import { useState } from 'react';
import { generatePack, replacementHook, HOOK_COUNT, cleanText } from './lib/generator';
import { packToCsv, packToText, download } from './lib/export';
import type { Niche, Pack, Pin, Tone } from './lib/types';
import { NICHES, TONES } from './lib/types';
import PinCard from './components/PinCard';

const STORAGE_KEY = 'pinpack.packs.v1';
const MAX_SAVED = 20;

function loadPacks(): Pack[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Pack[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [keyword, setKeyword] = useState('kitchen ideas');
  const [niche, setNiche] = useState<Niche>('kitchen');
  const [tone, setTone] = useState<Tone>('warm');
  const [packSize, setPackSize] = useState(5);
  const [roll, setRoll] = useState(0);
  const [pack, setPack] = useState<Pack | null>(null);
  const [saved, setSaved] = useState<Pack[]>(() => loadPacks());
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState('');
  const [keywordError, setKeywordError] = useState('');

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3000);
  };

  const buildPack = (nextRoll: number, size: number) => {
    const g = generatePack(keyword, niche, tone, size, nextRoll);
    setPack({
      id: `pack-${Date.now()}`,
      keyword: g.keyword,
      niche: g.niche,
      tone: g.tone,
      boardName: g.boardName,
      boardDescription: g.boardDescription,
      pins: g.pins,
      createdAt: new Date().toISOString(),
      source: 'local',
    });
    setCopied(false);
  };

  const generate = () => {
    if (!keyword.trim()) {
      setKeywordError('Type a keyword first — for example "kitchen ideas".');
      return;
    }
    setKeywordError('');
    setRoll(0);
    buildPack(0, packSize);
  };

  const shuffle = () => {
    if (!pack) return;
    const nextRoll = roll + 1;
    setRoll(nextRoll);
    buildPack(nextRoll, packSize);
  };

  const editPin = (id: string, patch: Partial<Pick<Pin, 'title' | 'description'>>) => {
    if (!pack) return;
    setPack({
      ...pack,
      pins: pack.pins.map((p) =>
        p.id === id ? { ...p, ...patch, title: cleanText(patch.title ?? p.title), description: cleanText(patch.description ?? p.description) } : p,
      ),
    });
  };

  const regeneratePin = (id: string) => {
    if (!pack) return;
    const usedTitles = pack.pins.filter((p) => p.id !== id).map((p) => p.title);
    const fresh = replacementHook(pack.niche, pack.keyword, usedTitles, roll + Date.now());
    if (!fresh) {
      showNotice('No unused hook left in this niche — try Shuffle for a fresh pack.');
      return;
    }
    setPack({
      ...pack,
      pins: pack.pins.map((p) => (p.id === id ? { ...p, ...fresh } : p)),
    });
  };

  const copyPin = async (pin: Pin) => {
    const text = [`Pin ${pin.slot}: ${pin.title}`, pin.description, pin.hashtags.join(' '), `Image: ${pin.slot}.png`].join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      showNotice('Copy failed — your browser blocked clipboard access. Select the text and copy it by hand.');
    }
  };

  const savePack = () => {
    if (!pack) return;
    if (saved.some((p) => p.id === pack.id)) {
      showNotice('This pack is already saved.');
      return;
    }
    const next = [pack, ...saved].slice(0, MAX_SAVED);
    setSaved(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      showNotice('Pack saved.');
    } catch {
      showNotice('Could not save — browser storage is full or blocked.');
    }
  };

  const loadSavedPack = (id: string) => {
    const found = saved.find((p) => p.id === id);
    if (!found) return;
    setPack(found);
    setKeyword(found.keyword);
    setNiche(found.niche);
    setTone(found.tone);
    setPackSize(found.pins.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteSavedPack = (id: string) => {
    const next = saved.filter((p) => p.id !== id);
    setSaved(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const copyAll = async () => {
    if (!pack) return;
    try {
      await navigator.clipboard.writeText(packToText(pack));
      setCopied(true);
    } catch {
      showNotice('Copy failed — your browser blocked clipboard access. Use Download CSV instead.');
    }
  };

  const printChecklist = () => window.print();

  return (
    <main>
      <header>
        <h1>PinPack Studio</h1>
        <p>One keyword → a complete 5-pin Pinterest pack in 2 minutes.</p>
        <p className="sub">
          Built for creators who post affiliate finds. Titles have no commas and no word
          “Amazon”. #ad #affiliate included. {HOOK_COUNT} hook patterns across 5 niches.
        </p>
      </header>

      <section className="how" aria-label="How it works">
        <ol>
          <li><strong>1. Type a keyword</strong> — the topic of your pins.</li>
          <li><strong>2. Pick a niche and tone</strong> — then generate your pack.</li>
          <li><strong>3. Edit, export, publish</strong> — copy all or download the CSV for your Excel workflow.</li>
        </ol>
      </section>

      <section className="form">
        <label className="field-keyword">
          Keyword
          <input
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              if (keywordError) setKeywordError('');
            }}
            placeholder="kitchen ideas"
            aria-label="Pinterest keyword"
          />
          {keywordError && <span className="error" role="alert">{keywordError}</span>}
        </label>
        <label>
          Niche
          <select value={niche} onChange={(e) => setNiche(e.target.value as Niche)}>
            {NICHES.map((n) => (
              <option key={n.value} value={n.value}>{n.label}</option>
            ))}
          </select>
        </label>
        <label>
          Tone
          <select value={tone} onChange={(e) => setTone(e.target.value as Tone)}>
            {TONES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </label>
        <label>
          Pack size
          <select value={packSize} onChange={(e) => setPackSize(Number(e.target.value))}>
            <option value={3}>3 pins</option>
            <option value={5}>5 pins</option>
          </select>
        </label>
        <button onClick={generate}>Generate pack</button>
      </section>

      {notice && <p className="notice" role="status">{notice}</p>}

      {pack && (
        <section className="pack-section">
          <h2>{pack.boardName}</h2>
          <p>{pack.boardDescription}</p>
          <div className="actions">
            <button onClick={copyAll}>{copied ? 'Copied!' : 'Copy all'}</button>
            <button onClick={() => download(`pinpack-${pack.keyword.replace(/\s+/g, '-')}.csv`, packToCsv(pack))}>
              Download CSV
            </button>
            <button onClick={shuffle}>Shuffle pack</button>
            <button onClick={savePack}>Save pack</button>
            <button className="btn-ghost" onClick={printChecklist}>Print checklist</button>
          </div>
          <div className="grid">
            {pack.pins.map((p) => (
              <PinCard key={p.id} pin={p} onEdit={editPin} onRegenerate={regeneratePin} onCopy={copyPin} />
            ))}
          </div>
          <p className="sub compliance">
            Affiliate disclosure: links in these pins may earn a commission. #ad #affiliate.
            Titles contain no commas and no word “Amazon” — per the Pinterest workflow.
          </p>
        </section>
      )}

      {!pack && (
        <section className="empty">
          <p>No pack yet. Type a keyword above and press <strong>Generate pack</strong> — try “kitchen ideas”, “toddler lunch ideas” or “cozy home decor”.</p>
        </section>
      )}

      <section>
        <h2>My packs ({saved.length})</h2>
        {saved.length === 0 ? (
          <p className="sub">Nothing saved yet. Generate a pack and press “Save pack” — it stays in this browser until cloud save is connected.</p>
        ) : (
          <ul className="saved-list">
            {saved.map((p) => (
              <li key={p.id}>
                <span>
                  <strong>{p.boardName}</strong> — {p.pins.length} pins ·{' '}
                  {new Date(p.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="saved-actions">
                  <button type="button" className="btn-small" onClick={() => loadSavedPack(p.id)}>Open</button>
                  <button type="button" className="btn-small btn-ghost" onClick={() => deleteSavedPack(p.id)}>Delete</button>
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="sub">Saved locally for now. Cloud save with Amplify Auth + PostgreSQL is the next step before submission.</p>
      </section>

      <footer>
        <p>PinPack Studio — AWS Amplify Your Ideas, Workplace efficiency. Runs on the Amplify free tier: $0/month. Not deployed yet. Not submitted.</p>
      </footer>
    </main>
  );
}
