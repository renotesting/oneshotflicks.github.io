import { useEffect, useRef, useState } from 'preact/hooks';
import { submitToFormspree } from '../scripts/formspree.js';
import { CAPTCHA_MESSAGES, isCaptchaRejection, loadRecaptcha, recaptchaSiteKey } from '../scripts/recaptcha.js';
import { isValidEmail, isNonEmpty } from '../scripts/validation.js';
import { inquiryTypes, packageLines, packages, sports } from '../data/catalogue.js';

const ROLES = ['Parent or guardian', 'Athlete (18+)', 'Athlete (under 18)', 'Coach or school staff', 'Other'];

const MESSAGE_PROMPTS = {
  order: 'Which game (teams and date) and which athlete? Want photos and a reel? Order each from the game it was shot at. Add any trading cards or posters too.',
  portraits: 'Who is the session for, which sport, and roughly when?',
  team: 'Which team, how many games or events, and what would you like (photos, video, season package)?',
  video: 'Highlight or recruiting video? Which games, and when do you need it?',
  removal: 'Which photo (a link or a description) and where you saw it.',
  other: 'How can I help?'
};

const EMPTY = { type: 'order', role: ROLES[0], name: '', email: '', phone: '', sport: '', pkg: packages[0].id, message: '' };

const FIELD_LABELS = { name: 'Your name', email: 'Email', message: 'Details', captcha: 'Robot check' };

const typeLabel = (id) => inquiryTypes.find((type) => type.id === id)?.label || id;

export default function ContactForm() {
  const [fields, setFields] = useState(EMPTY);
  const [gotcha, setGotcha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  // 'loading' | 'ready' | 'blocked'; unused when no site key is configured.
  const [captchaState, setCaptchaState] = useState('loading');
  const captchaBox = useRef(null);
  const captchaWidget = useRef(null);
  const statusBox = useRef(null);

  // Bring the result into view: the button is often at the bottom of a long form on a phone.
  useEffect(() => {
    if ((error || success) && statusBox.current) {
      statusBox.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
      statusBox.current.focus({ preventScroll: true });
    }
  }, [error, success]);

  const update = (key) => (event) => setFields((current) => ({ ...current, [key]: event.target.value }));

  // Links like /contact?type=removal or /contact?type=order&package=spotlight preselect the form.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get('type');
    const pkg = params.get('package');
    setFields((current) => ({
      ...current,
      ...(inquiryTypes.some((item) => item.id === type) && { type }),
      ...(packages.some((item) => item.id === pkg) && { pkg })
    }));
  }, []);

  useEffect(() => {
    if (!recaptchaSiteKey) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const grecaptcha = await loadRecaptcha();
        if (cancelled || !captchaBox.current) return;
        captchaWidget.current = grecaptcha.render(captchaBox.current, {
          sitekey: recaptchaSiteKey,
          theme: 'dark',
          callback: () => setFieldErrors((errors) => ({ ...errors, captcha: '' })),
          'expired-callback': () => setFieldErrors((errors) => ({ ...errors, captcha: CAPTCHA_MESSAGES.rejected }))
        });
        setCaptchaState('ready');
      } catch {
        if (!cancelled) setCaptchaState('blocked');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function captchaToken() {
    if (captchaWidget.current === null) return '';
    return window.grecaptcha.getResponse(captchaWidget.current);
  }

  // Each token works for one submission only, so start the checkbox fresh after every attempt.
  function resetCaptcha() {
    if (captchaWidget.current !== null) window.grecaptcha.reset(captchaWidget.current);
  }

  const isOrder = fields.type === 'order';
  const isRemoval = fields.type === 'removal';
  const needsGuardian = fields.role === 'Athlete (under 18)' && !isRemoval;

  async function onSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    const nextErrors = {};
    if (!isNonEmpty(fields.name)) nextErrors.name = 'Name is required.';
    if (!isValidEmail(fields.email)) nextErrors.email = 'Enter a valid email.';
    if (!isNonEmpty(fields.message)) nextErrors.message = 'Please add a few details.';

    const token = recaptchaSiteKey ? captchaToken() : '';
    if (recaptchaSiteKey && captchaState === 'ready' && !token) nextErrors.captcha = CAPTCHA_MESSAGES.unticked;
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      // Name every problem here too: the red text under each field is easy to miss on a long form.
      setError(Object.entries(nextErrors).map(([key, message]) => `${FIELD_LABELS[key]}: ${message}`).join(' '));
      return;
    }
    if (recaptchaSiteKey && captchaState !== 'ready') {
      setError(captchaState === 'blocked' ? CAPTCHA_MESSAGES.blocked : 'The "I\'m not a robot" check is still loading. Try again in a moment.');
      return;
    }

    setLoading(true);
    const name = fields.name.trim();
    const chosenPackage = packages.find((item) => item.id === fields.pkg);
    const result = await submitToFormspree({
      'request type': typeLabel(fields.type),
      name,
      'they are': fields.role,
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      ...(!isRemoval && { sport: fields.sport || 'Not specified' }),
      ...(isOrder && chosenPackage && { package: `${chosenPackage.name} (${chosenPackage.line}, ${chosenPackage.price})` }),
      message: fields.message.trim(),
      _subject: `${isRemoval ? 'REMOVAL REQUEST' : typeLabel(fields.type)} from ${name}`,
      // Honeypot: Formspree drops submissions where a bot filled this hidden field.
      _gotcha: gotcha,
      ...(token && { 'g-recaptcha-response': token })
    });
    setLoading(false);
    resetCaptcha();

    if (result.ok) {
      setSuccess(isRemoval
        ? 'Got it. The photo will come down, usually within 48 hours, and you\'ll get an email when it\'s done.'
        : isOrder
          ? 'Thanks! I\'ll confirm your order by email with e-transfer details and the consent form if it isn\'t signed yet.'
          : 'Thanks! I\'ll reply by email, usually within a day or two.');
      setFields((current) => ({ ...EMPTY, type: current.type }));
    } else if (isCaptchaRejection(result)) {
      if (!recaptchaSiteKey) {
        // Formspree has reCAPTCHA on but the site has no key to show the checkbox with.
        console.warn(`Formspree rejected the message for reCAPTCHA: "${result.message}". Set PUBLIC_RECAPTCHA_SITE_KEY and add the matching secret key under the form's Custom reCAPTCHA settings.`);
      }
      setError(recaptchaSiteKey ? CAPTCHA_MESSAGES.rejected : CAPTCHA_MESSAGES.notSetUp);
    } else {
      console.warn('Formspree did not accept the message:', result);
      setError(result.message);
    }
  }

  return (
    <form class="inquiry" onSubmit={onSubmit} noValidate>
      <fieldset class="field chips">
        <legend>What do you need?</legend>
        {inquiryTypes.map((type) => (
          <label class="chip">
            <input type="radio" name="type" value={type.id} checked={fields.type === type.id} onChange={update('type')} />
            <span>{type.label}</span>
          </label>
        ))}
      </fieldset>
      <div class="inquiry-row">
        <label class="field">
          <span>Your name</span>
          <input type="text" name="name" aria-invalid={fieldErrors.name ? 'true' : undefined} value={fields.name} onInput={update('name')} autocomplete="name" maxlength="100" />
          {fieldErrors.name && <span class="field-error">{fieldErrors.name}</span>}
        </label>
        <label class="field">
          <span>You are</span>
          <select name="role" value={fields.role} onChange={update('role')}>
            {ROLES.map((role) => <option value={role}>{role}</option>)}
          </select>
        </label>
      </div>
      {needsGuardian && (
        <p class="notice">Since you're under 18, a parent or guardian will need to sign the consent form before I can complete an order or booking. I'll email it to you.</p>
      )}
      <div class="inquiry-row">
        <label class="field">
          <span>Email</span>
          <input type="email" name="email" aria-invalid={fieldErrors.email ? 'true' : undefined} value={fields.email} onInput={update('email')} autocomplete="email" maxlength="254" />
          {fieldErrors.email && <span class="field-error">{fieldErrors.email}</span>}
        </label>
        <label class="field">
          <span>Phone (optional)</span>
          <input type="tel" name="phone" value={fields.phone} onInput={update('phone')} autocomplete="tel" maxlength="30" />
        </label>
      </div>
      {!isRemoval && (
        <div class="inquiry-row">
          <label class="field">
            <span>Sport</span>
            <select name="sport" value={fields.sport} onChange={update('sport')}>
              <option value="">Choose a sport</option>
              {sports.map((sport) => <option value={sport.name}>{sport.name}</option>)}
            </select>
          </label>
          {isOrder && (
            <label class="field">
              <span>Package</span>
              <select name="package" value={fields.pkg} onChange={update('pkg')}>
                {packageLines.map((line) => (
                  <optgroup label={`${line.name} (${line.label.toLowerCase()})`}>
                    {packages.filter((item) => item.line === line.id).map((item) => (
                      <option value={item.id}>{item.name} · {item.price}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      <label class="field">
        <span>Details</span>
        <textarea name="message" rows="5" aria-invalid={fieldErrors.message ? 'true' : undefined} value={fields.message} onInput={update('message')} maxlength="5000" placeholder={MESSAGE_PROMPTS[fields.type]}></textarea>
        {fieldErrors.message && <span class="field-error">{fieldErrors.message}</span>}
      </label>
      <input
        class="honeypot"
        type="text"
        name="_gotcha"
        value={gotcha}
        onInput={(e) => setGotcha(e.target.value)}
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
      />
      {recaptchaSiteKey && (
        <div class="captcha">
          <div ref={captchaBox}></div>
          {captchaState === 'loading' && <span class="captcha-note">Loading the "I'm not a robot" check…</span>}
          {captchaState === 'blocked' && <span class="field-error">{CAPTCHA_MESSAGES.blocked}</span>}
          {fieldErrors.captcha && <span class="field-error">{fieldErrors.captcha}</span>}
        </div>
      )}
      <button class="pill pill-solid" type="submit" disabled={loading}>
        {loading ? 'Sending…' : isRemoval ? 'Send removal request' : isOrder ? 'Send order' : 'Send'}
      </button>
      {/* Next to the button, where the visitor is looking, and scrolled into view when it changes. */}
      <div ref={statusBox} tabindex="-1" class="form-status">
        {error && <p class="notice notice-error" role="alert">{error}</p>}
        {success && <p class="notice notice-ok" role="status">{success}</p>}
      </div>
    </form>
  );
}
