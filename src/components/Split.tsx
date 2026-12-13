import { Children, cloneElement, isValidElement, type ElementType, type ReactNode, type ReactElement } from 'react';

/** Wraps every word in a masked span so headlines can reveal word by word, without touching the DOM after render. */
function words(node: ReactNode, k = 'w'): ReactNode {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) ? ' ' : w ? <span className="line" style={{ display: 'inline-block' }} key={k + i}><span>{w}</span></span> : null));
  }
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    return cloneElement(el, { key: k }, Children.map(el.props.children, (c, i) => words(c, k + '-' + i)));
  }
  if (Array.isArray(node)) return node.map((c, i) => words(c, k + i));
  return node;
}
const text = (n: ReactNode): string => typeof n === 'string' ? n : Array.isArray(n) ? n.map(text).join('') : isValidElement(n) ? text((n.props as { children?: ReactNode }).children) : '';

export function Split({ as: Tag = 'h2', className, children, manual, ...rest }: { as?: ElementType; className?: string; children: ReactNode; manual?: boolean } & Record<string, unknown>) {
  return (
    <Tag className={className} data-split={manual ? 'manual' : ''} aria-label={text(children)} {...rest}>
      <span aria-hidden="true">{words(children)}</span>
    </Tag>
  );
}
