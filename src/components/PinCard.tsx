import { useState } from 'react';
import type { Pin } from '../lib/types';

interface PinCardProps {
  pin: Pin;
  onEdit: (id: string, patch: Partial<Pick<Pin, 'title' | 'description'>>) => void;
  onRegenerate: (id: string) => void;
  onCopy: (pin: Pin) => void;
}

export default function PinCard({ pin, onEdit, onRegenerate, onCopy }: PinCardProps) {
  const [checked, setChecked] = useState<boolean[]>(() => pin.imageChecklist.map(() => false));
  const [copied, setCopied] = useState(false);

  const toggleCheck = (i: number) => {
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  const handleCopy = () => {
    onCopy(pin);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const doneCount = checked.filter(Boolean).length;

  return (
    <article className="pin-card">
      <div className="pin-slot">
        <span>Image {pin.slot}.png</span>
        <span className="check-progress">
          {doneCount}/{pin.imageChecklist.length} ready
        </span>
      </div>
      <label className="pin-field">
        <span className="field-label">Title</span>
        <input
          className="pin-title-input"
          value={pin.title}
          onChange={(e) => onEdit(pin.id, { title: e.target.value })}
          aria-label={`Title for pin ${pin.slot}`}
        />
      </label>
      <label className="pin-field">
        <span className="field-label">Description</span>
        <textarea
          className="pin-desc-input"
          value={pin.description}
          rows={2}
          onChange={(e) => onEdit(pin.id, { description: e.target.value })}
          aria-label={`Description for pin ${pin.slot}`}
        />
      </label>
      <p className="tags">{pin.hashtags.join(' ')}</p>
      <ul className="checklist">
        {pin.imageChecklist.map((c, i) => (
          <li key={c}>
            <label className="check-item">
              <input type="checkbox" checked={checked[i]} onChange={() => toggleCheck(i)} />
              <span className={checked[i] ? 'done' : ''}>{c}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="pin-actions">
        <button type="button" className="btn-small" onClick={() => onRegenerate(pin.id)}>
          New title
        </button>
        <button type="button" className="btn-small btn-ghost" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy pin'}
        </button>
      </div>
    </article>
  );
}
