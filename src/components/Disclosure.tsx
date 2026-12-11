import type { ComponentChildren } from 'preact';
import { useStore, toggled } from '../state/store';
import { useApp } from './context';

interface Props {
  nodeKey: string;
  level: 1 | 2 | 3;
  header: ComponentChildren;
  children: () => ComponentChildren; // lazy: body is rendered only when open
  id?: string;
  highlight?: boolean;
}

/** One expandable node of the accordion; open state lives in the store under `nodeKey`. */
export function Disclosure({ nodeKey, level, header, children, id, highlight }: Props) {
  const { store } = useApp();
  const open = useStore(store, (s) => s.open.has(nodeKey));
  return (
    <div class={`node level-${level} ${open ? 'open' : ''} ${highlight ? 'highlight' : ''}`} id={id}>
      <button
        class="node-header"
        aria-expanded={open}
        onClick={() => store.set((s) => ({ open: toggled(s.open, nodeKey) }))}
      >
        <span class="caret">{open ? '▾' : '▸'}</span>
        <span class="node-title">{header}</span>
      </button>
      {open && <div class="node-body">{children()}</div>}
    </div>
  );
}
