import { useEffect, useRef, useState } from 'react';
import { saveBlob } from '../lib/saveBlob';

interface Props {
  title: string;
  subtitle?: string;
  /** Loads the Word file to show. */
  load: () => Promise<{ blob: Blob; name: string }>;
  onClose: () => void;
}

/** Full-screen preview of a Word document, with Download. Esc or the backdrop closes it. */
export default function DocPreview({ title, subtitle, load, onClose }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [file, setFile] = useState<{ blob: Blob; name: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pages, setPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pageWidth, setPageWidth] = useState(794);
  const [fit, setFit] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const f = await load();
        if (!alive) return;
        setFile(f);
        const { renderDocx } = await import('../lib/docxPreview');
        const doc = await renderDocx(f.blob);
        if (!alive || !host.current) return;
        host.current.replaceChildren(...doc.pages);
        setPages(doc.pages.length);
        setPageWidth(doc.pageWidth);
      } catch (e) {
        if (alive) setError((e as Error).message || 'Could not open the document.');
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // fit the page to the window width on small screens
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fit) return;
    const set = () => {
      const w = scroller.current?.clientWidth ?? pageWidth;
      setZoom(Math.min(1, (w - 32) / pageWidth));
    };
    set();
    window.addEventListener('resize', set);
    return () => window.removeEventListener('resize', set);
  }, [fit, pageWidth]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const step = (d: number) => {
    setFit(false);
    setZoom((z) => Math.min(2, Math.max(0.4, Math.round((z + d) * 10) / 10)));
  };

  return (
    <div className="preview-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={`Preview: ${title}`}>
      <div className="preview">
        <header className="preview-bar">
          <div className="preview-title">
            <strong>{title}</strong>
            <span className="faint small">{subtitle ?? file?.name ?? 'Loading…'}{pages > 0 && ` · ${pages} section${pages === 1 ? '' : 's'}`}</span>
          </div>
          <div className="preview-tools">
            <button className="btn btn-soft btn-sm" onClick={() => step(-0.1)} aria-label="Zoom out">−</button>
            <span className="mono small" style={{ minWidth: 42, textAlign: 'center' }}>{Math.round(zoom * 100)}%</span>
            <button className="btn btn-soft btn-sm" onClick={() => step(0.1)} aria-label="Zoom in">+</button>
            <button className="btn btn-primary btn-sm" disabled={!file} onClick={() => file && saveBlob(file.blob, file.name)}>
              ⬇ Download Word
            </button>
            <button className="btn btn-soft btn-sm" onClick={onClose} aria-label="Close preview">✕</button>
          </div>
        </header>
        <div className="preview-scroll" ref={scroller}>
          {error && <p className="error-note" style={{ margin: 24 }}>{error}</p>}
          {!error && !pages && <p className="faint" style={{ margin: 24 }}>Opening the document…</p>}
          <div className="preview-pages" ref={host} style={{ zoom }} />
        </div>
        <footer className="preview-foot faint small">
          Preview of the Word file. Yellow highlights are details to confirm or fill in. Page breaks follow the document; Word may lay out long sections over more pages.
        </footer>
      </div>
    </div>
  );
}
