import { useState } from 'preact/hooks';

export default function NavToggle({ links }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        class="menu-toggle"
        type="button"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls="drawer"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div class={`drawer${open ? ' is-open' : ''}`} id="drawer">
        {links.map((item, index) => (
          <a href={item.href} onClick={() => setOpen(false)}>
            <span class="drawer-index">{String(index + 1).padStart(2, '0')}</span>
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
