import { useRef } from 'react';

/**
 * Anchor that leans toward the cursor (desktop only).
 * Same styling API as a plain <a> — pass className, href, children.
 */
export default function MagneticButton({ children, className = '', ...rest }) {
  const ref = useRef(null);
  const strength = 0.25;

  const onMove = (e) => {
    if (matchMedia('(hover: none)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = '';
  };

  return (
    <a
      ref={ref}
      className={`magnetic ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
    </a>
  );
}
