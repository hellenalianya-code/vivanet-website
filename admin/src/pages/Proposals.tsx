import { useMemo, useState } from 'react';
import Shell from '../components/Shell';
import { Badge, Empty, ErrorNote, Loading } from '../components/ui';
import DocPreview from '../components/DocPreview';
import { DEMO } from '../lib/api';
import { getProposalFile } from '../lib/proposalFile';
import { fmt, today } from '../lib/dates';
import { saveBlob } from '../lib/saveBlob';
import { useTable } from '../lib/useData';
import type { Tender, TenderStatus } from '../lib/types';
import { DaysLeft, isClosed } from './Tenders';

const KIND = { tender: 'Tender', funding: 'Funding', prequalification: 'Supplier list' } as const;

/**
 * Proposals: every open tender from the weekly report with a Word draft ready.
 * Tailored drafts (written by the Sunday research) come first; the rest get an instant template draft.
 * The admin decides: Bid (status → Applying) or Skip (status → Skipped).
 */
export default function Proposals() {
  const tenders = useTable('tenders', { order: 'closes_on.asc' });
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSkipped, setShowSkipped] = useState(false);
  const [preview, setPreview] = useState<{ t: Tender; tailored: boolean } | null>(null);

  const latest = tenders.rows.reduce((m, r) => (r.last_seen > m ? r.last_seen : m), '');
  const groups = useMemo(() => {
    const open = tenders.rows.filter((r) => !isClosed(r) && r.kind !== 'funding');
    const byFit = (a: Tender, b: Tender) =>
      Number(!!b.proposal_path) - Number(!!a.proposal_path) || (a.closes_on ?? '9999').localeCompare(b.closes_on ?? '9999');
    return {
      decide: open.filter((r) => ['new', 'reviewing'].includes(r.status) && (r.last_seen === latest || r.proposal_path)).sort(byFit),
      bidding: open.filter((r) => ['applying', 'submitted'].includes(r.status)).sort(byFit),
      skipped: tenders.rows.filter((r) => r.status === 'skipped' && !isClosed(r)),
    };
  }, [tenders.rows, latest]);

  const download = async (t: Tender, tailored: boolean) => {
    setBusy(`${t.id}-${tailored}`);
    setError(null);
    try {
      const f = await getProposalFile(t, tailored);
      saveBlob(f.blob, f.name);
    } catch (e) {
      setError(`${t.buyer}: ${(e as Error).message}`);
    } finally {
      setBusy(null);
    }
  };

  const decide = (t: Tender, status: TenderStatus) => tenders.patch(t.id, { status });

  const card = (t: Tender, mode: 'decide' | 'bidding' | 'skipped') => (
    <li key={t.id} className={`prop${t.proposal_path ? ' tailored' : ''}`}>
      <DaysLeft t={t} />
      <div className="prop-main">
        <span className="tender-buyer">
          <a href={`#/tenders/${t.id}?tab=open`}>{t.buyer}</a>
          {t.proposal_path ? <Badge tone="violet">Tailored draft</Badge> : <Badge>Template draft</Badge>}
          <Badge tone={t.kind === 'prequalification' ? 'teal' : 'neutral'}>{KIND[t.kind]}</Badge>
        </span>
        <span className="tender-title">{t.title}</span>
        <span className="tender-meta">
          {t.reference && <code>{t.reference}</code>}
          Closes: {t.closes ?? 'not stated'}
        </span>
        {(t.proposal_summary || t.fit) && <p className="prop-summary">{t.proposal_summary || t.fit}</p>}
        <div className="prop-actions">
          <button className={`btn btn-sm ${t.proposal_path ? 'btn-primary' : 'btn-soft'}`} onClick={() => setPreview({ t, tailored: !!t.proposal_path })}>
            👁 {t.proposal_path ? 'Preview tailored draft' : 'Preview draft'}
          </button>
          <button className="link small" onClick={() => download(t, !!t.proposal_path)} disabled={busy === `${t.id}-${!!t.proposal_path}`}>
            {busy === `${t.id}-${!!t.proposal_path}` ? 'Preparing…' : 'Download Word'}
          </button>
          {t.proposal_path && (
            <button className="link small faint" onClick={() => setPreview({ t, tailored: false })}>
              or view a blank template
            </button>
          )}
        </div>
      </div>
      <div className="prop-decide">
        {mode === 'decide' && (
          <>
            <button className="btn btn-primary btn-sm" onClick={() => decide(t, 'applying')}>
              ✓ Bid
            </button>
            <button className="btn btn-soft btn-sm" onClick={() => decide(t, 'skipped')}>
              Skip
            </button>
          </>
        )}
        {mode === 'bidding' && (
          <>
            <Badge tone={t.status === 'submitted' ? 'teal' : 'amber'}>{t.status === 'submitted' ? 'Submitted' : 'Bidding'}</Badge>
            {t.status === 'applying' && (
              <button className="btn btn-soft btn-sm" onClick={() => decide(t, 'submitted')}>
                Mark submitted
              </button>
            )}
            <button className="link small" onClick={() => decide(t, 'reviewing')}>
              Undo
            </button>
          </>
        )}
        {mode === 'skipped' && (
          <button className="link small" onClick={() => decide(t, 'reviewing')}>
            Reconsider
          </button>
        )}
      </div>
    </li>
  );

  return (
    <Shell page="proposals" title="Proposals">
      <p className="hint">
        Each week the research finds tenders and drafts proposals. <strong>Tailored drafts</strong> are written for the best-fit tenders; every other open tender has a template draft.
        Preview any draft here, then download the Word file when you're ready. Decide which ones to bid for{latest ? ` (latest report: ${fmt(latest)})` : ''}.
        {DEMO && ' In demo mode tailored drafts are not available, so all downloads use the template.'}
      </p>
      <ErrorNote error={error || tenders.error} onRetry={tenders.error ? tenders.reload : undefined} />
      {tenders.loading && !tenders.rows.length ? (
        <Loading />
      ) : (
        <>
          <section>
            <h2 className="section-h">
              To decide <span className="count">{groups.decide.length}</span>
            </h2>
            {!groups.decide.length ? <Empty title="Nothing waiting for a decision">New tenders arrive with each Monday report.</Empty> : <ul className="prop-list">{groups.decide.map((t) => card(t, 'decide'))}</ul>}
          </section>
          <section>
            <h2 className="section-h">
              Bidding <span className="count">{groups.bidding.length}</span>
            </h2>
            {!groups.bidding.length ? <p className="faint small">Tenders you choose to bid for appear here.</p> : <ul className="prop-list">{groups.bidding.map((t) => card(t, 'bidding'))}</ul>}
          </section>
          {groups.skipped.length > 0 && (
            <section>
              <button className="link" onClick={() => setShowSkipped((v) => !v)}>
                {showSkipped ? 'Hide' : 'Show'} {groups.skipped.length} skipped
              </button>
              {showSkipped && <ul className="prop-list" style={{ marginTop: 10 }}>{groups.skipped.map((t) => card(t, 'skipped'))}</ul>}
            </section>
          )}
          <p className="faint small">Funding calls are not listed here; see Tenders → All open. Closed tenders drop off automatically ({fmt(today())}).</p>
        </>
      )}
      {preview && (
        <DocPreview
          key={`${preview.t.id}-${preview.tailored}`}
          title={preview.t.buyer}
          load={() => getProposalFile(preview.t, preview.tailored)}
          onClose={() => setPreview(null)}
        />
      )}
    </Shell>
  );
}
