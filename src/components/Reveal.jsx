import useReveal from '../hooks/useReveal.js';

/**
 * Wraps children in a div that fades/slides in when visible.
 * Pass `delay` in seconds (e.g. 0.2) and an optional `as` (defaults to 'div').
 */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style = {}, ...rest }) {
  const { ref, visible } = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ' ' + className : ''}`}
      style={{ '--d': `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
