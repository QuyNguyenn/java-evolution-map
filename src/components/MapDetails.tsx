import { useState } from 'preact/hooks';
import type { Feature } from '../model/types';
import { FeatureDetail, ImpactBadge, StageChip } from './FeatureItem';
import { useApp } from './context';

interface Props {
  f: Feature;
  onClose: () => void;
  onOpenInList: () => void;
  /** Lie over the map instead of beside it (Fit on a small window). */
  overlay?: boolean;
}

/** A change's details beside the full-screen map (a bottom sheet on phones). */
export function MapDetails({ f, onClose, onOpenInList, overlay }: Props) {
  const { data } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const track = data.tracks.find((t) => t.id === f.track);
  const versions = [...new Set(f.stages.map((s) => s.version))];
  const copy = () => {
    const url = `${location.origin}${location.pathname}#${f.id}`;
    navigator.clipboard?.writeText(url).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };
  return (
    <aside class={`map-details ${expanded ? 'expanded' : ''} ${overlay ? 'overlay' : ''}`} aria-label="Change details">
      <button
        class="sheet-handle"
        aria-label={expanded ? 'Show less' : 'Show more'}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      />
      <div class="details-head">
        <div class="details-title">
          <span class="overline">{track?.title}</span>
          <h2 dangerouslySetInnerHTML={{ __html: f.html.title }} />
          <div class="chips">
            {versions.map((v) => (
              <StageChip key={v} f={f} version={v} />
            ))}
            <ImpactBadge f={f} />
          </div>
        </div>
        <button class="icon-btn" aria-label="Close details" onClick={onClose}>
          ✕
        </button>
      </div>
      <div class="details-body">
        <FeatureDetail f={f} key={f.id} />
      </div>
      <div class="details-foot">
        <button class="text-btn" onClick={onOpenInList}>
          Open in the list ↓
        </button>
        <button class="text-btn" onClick={copy}>
          {copied ? 'Link copied' : 'Copy link'}
        </button>
        <span class="details-hint">← → changes</span>
      </div>
    </aside>
  );
}
