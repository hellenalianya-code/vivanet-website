import { useCallback, useEffect, useState, type FormEvent } from 'react';
import Shell from '../components/Shell';
import { Badge, Drawer, Empty, ErrorNote, Field, Loading } from '../components/ui';
import { DEMO, db, downloadFile, files } from '../lib/api';
import { SOFTWARE_STATUS, type SoftwareProject, type SoftwareStatus } from '../lib/types';

const BUCKET = 'software';
const STATUS_TONE: Record<SoftwareStatus, string> = { idea: 'grey', in_progress: 'amber', pilot: 'blue', live: 'green', paused: 'grey' };
const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'project';

/** Private software projects: a bar of projects across the top, then the chosen project's details and screenshots. */
export default function Software({ slug, edit }: { slug: string | null; edit: boolean }) {
  const [projects, setProjects] = useState<SoftwareProject[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<SoftwareProject | 'new' | null>(null);

  const load = useCallback(() => {
    setError(null);
    db.list('software_projects', { order: 'sort.asc,name.asc' }).then(setProjects, (e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  const current = projects?.find((p) => p.slug === slug) ?? projects?.[0] ?? null;
  useEffect(() => {
    if (edit && current) setEditing(current);
  }, [edit, current]);

  return (
    <Shell
      page="software"
      title="Software projects"
      actions={
        <button className="btn btn-primary" onClick={() => setEditing('new')}>
          + Add project
        </button>
      }
    >
      <p className="faint small sw-private">🔒 Private: only Vivanet admins can see these projects and screenshots. Nothing here is on the public website.</p>
      {error && <ErrorNote error={error} onRetry={load} />}
      {!projects && !error && <Loading />}
      {projects && projects.length === 0 && (
        <Empty title="No software projects yet">Add your first project with the button above.</Empty>
      )}
      {projects && projects.length > 0 && current && (
        <>
          <nav className="tabs sw-nav" aria-label="Software projects">
            {projects.map((p) => (
              <a key={p.id} href={`#/software/${p.slug}`} aria-current={p.id === current.id ? 'page' : undefined}>
                {p.name}
              </a>
            ))}
          </nav>
          <ProjectView key={current.id} p={current} onEdit={() => setEditing(current)} />
        </>
      )}

      <Drawer open={!!editing} onClose={() => { setEditing(null); if (edit) location.hash = `#/software/${current?.slug ?? ''}`; }} title={editing === 'new' ? 'New software project' : 'Edit project'}>
        {editing && (
          <ProjectForm
            key={editing === 'new' ? 'new' : editing.id}
            project={editing === 'new' ? null : editing}
            onSaved={(p) => {
              setEditing(null);
              load();
              location.hash = `#/software/${p.slug}`;
            }}
            onDeleted={() => {
              setEditing(null);
              load();
              location.hash = '#/software';
            }}
          />
        )}
      </Drawer>
    </Shell>
  );
}

function ProjectView({ p, onEdit }: { p: SoftwareProject; onEdit: () => void }) {
  const status = SOFTWARE_STATUS.find((s) => s.id === p.status)?.label ?? p.status;
  return (
    <div className="sw-view">
      <section className="panel sw-head">
        <div>
          <div className="sw-title">
            <h2>{p.name}</h2>
            <Badge tone={STATUS_TONE[p.status]}>{status}</Badge>
          </div>
          {p.tagline && <p className="sw-tagline">{p.tagline}</p>}
        </div>
        <div className="sw-actions">
          {p.live_url && (
            <a className="btn btn-primary" href={p.live_url} target="_blank" rel="noopener noreferrer">
              Open live site ↗
            </a>
          )}
          {p.repo_url && (
            <a className="btn btn-soft" href={p.repo_url} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
          <button className="btn btn-soft" onClick={onEdit}>
            Edit
          </button>
        </div>
      </section>

      {p.summary && (
        <section className="panel">
          <h2>Overview</h2>
          {p.summary.split(/\n{2,}/).map((para, i) => (
            <p key={i} className="sw-para">{para}</p>
          ))}
        </section>
      )}

      {p.features.length > 0 && (
        <section className="sw-features">
          {p.features.map((f, i) => (
            <div className="panel sw-feature" key={i}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </section>
      )}

      <Screenshots slug={p.slug} />

      {p.notes && (
        <section className="panel">
          <h2>Notes</h2>
          <p className="sw-para" style={{ whiteSpace: 'pre-wrap' }}>{p.notes}</p>
        </section>
      )}
    </div>
  );
}

type Shot = { name: string; path: string; url: string };

function Screenshots({ slug }: { slug: string }) {
  const [shots, setShots] = useState<Shot[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState('');
  const [open, setOpen] = useState<number | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const list = (await files.list(BUCKET, slug)).filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f.name));
      const out: Shot[] = [];
      for (const f of list) {
        const blob = await downloadFile(BUCKET, f.path);
        out.push({ name: f.name, path: f.path, url: URL.createObjectURL(blob) });
      }
      setShots((old) => {
        old?.forEach((s) => URL.revokeObjectURL(s.url));
        return out;
      });
    } catch (e) {
      setError((e as Error).message);
      setShots([]);
    }
  }, [slug]);
  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => () => shots?.forEach((s) => URL.revokeObjectURL(s.url)), [shots]);

  useEffect(() => {
    if (open === null || !shots) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % shots.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + shots.length) % shots.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, shots]);

  const upload = async (list: FileList | null) => {
    if (!list?.length) return;
    try {
      for (const [i, f] of Array.from(list).entries()) {
        setBusy(`Uploading ${i + 1} of ${list.length}…`);
        const safe = f.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
        await files.upload(BUCKET, `${slug}/${Date.now()}-${safe}`, f);
      }
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy('');
    }
  };

  const remove = async (s: Shot) => {
    if (!confirm(`Delete this screenshot (${s.name})? This can't be undone.`)) return;
    setBusy('Deleting…');
    try {
      await files.remove(BUCKET, s.path);
      setOpen(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy('');
    }
  };

  const nice = (n: string) => n.replace(/^\d+-/, '').replace(/\.[a-z]+$/i, '').replace(/[-_]+/g, ' ');

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Screenshots</h2>
        <label className={`btn btn-soft sw-upload${DEMO ? ' disabled' : ''}`}>
          {busy || '+ Add screenshots'}
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple disabled={!!busy || DEMO} onChange={(e) => { upload(e.target.files); e.target.value = ''; }} hidden />
        </label>
      </div>
      {error && <ErrorNote error={error} onRetry={load} />}
      {!shots && !error && <Loading />}
      {shots && shots.length === 0 && !error && (
        <p className="faint">{DEMO ? 'Screenshots are only available with the real database.' : 'No screenshots yet. Add PNG, JPG or WebP images; they stay private to admins.'}</p>
      )}
      {shots && shots.length > 0 && (
        <div className="sw-shots">
          {shots.map((s, i) => (
            <figure key={s.path} className="sw-shot">
              <button onClick={() => setOpen(i)} aria-label={`View ${nice(s.name)}`}>
                <img src={s.url} alt={nice(s.name)} loading="lazy" />
              </button>
              <figcaption>{nice(s.name)}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {open !== null && shots?.[open] && (
        <div className="sw-lightbox" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <img src={shots[open].url} alt={nice(shots[open].name)} />
          <div className="sw-lb-bar">
            <button className="btn btn-soft" onClick={() => setOpen((open - 1 + shots.length) % shots.length)}>‹ Previous</button>
            <span>{open + 1} / {shots.length} · {nice(shots[open].name)}</span>
            <button className="btn btn-soft" onClick={() => setOpen((open + 1) % shots.length)}>Next ›</button>
            <button className="btn btn-danger" onClick={() => remove(shots[open])}>Delete</button>
            <button className="btn btn-soft" onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}

const featuresToText = (f: SoftwareProject['features']) => f.map((x) => (x.body ? `${x.title}: ${x.body}` : x.title)).join('\n');
const textToFeatures = (t: string) =>
  t
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const i = l.indexOf(':');
      return i > 0 ? { title: l.slice(0, i).trim(), body: l.slice(i + 1).trim() } : { title: l, body: '' };
    });

function ProjectForm({ project, onSaved, onDeleted }: { project: SoftwareProject | null; onSaved: (p: SoftwareProject) => void; onDeleted: () => void }) {
  const [f, setF] = useState({
    name: project?.name ?? '',
    tagline: project?.tagline ?? '',
    status: project?.status ?? ('in_progress' as SoftwareStatus),
    summary: project?.summary ?? '',
    features: featuresToText(project?.features ?? []),
    live_url: project?.live_url ?? '',
    repo_url: project?.repo_url ?? '',
    notes: project?.notes ?? '',
    sort: String(project?.sort ?? 100),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((o) => ({ ...o, [k]: e.target.value }));

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!f.name.trim()) return setError('Give the project a name.');
    setSaving(true);
    setError(null);
    const row = {
      name: f.name.trim(),
      tagline: f.tagline.trim() || null,
      status: f.status,
      summary: f.summary.trim() || null,
      features: textToFeatures(f.features),
      live_url: f.live_url.trim() || null,
      repo_url: f.repo_url.trim() || null,
      notes: f.notes.trim() || null,
      sort: Number(f.sort) || 100,
      updated_at: new Date().toISOString(),
    };
    try {
      const saved = project ? await db.update('software_projects', project.id, row) : await db.insert('software_projects', { ...row, slug: slugify(f.name) });
      onSaved(saved);
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  };

  const del = async () => {
    if (!project) return;
    if (!confirm(`Delete "${project.name}" from the admin? Its screenshots stay in storage until you delete them. This can't be undone.`)) return;
    await db.remove('software_projects', project.id);
    onDeleted();
  };

  return (
    <form className="detail" onSubmit={save}>
      <Field label="Name">
        <input value={f.name} onChange={set('name')} maxLength={120} required />
      </Field>
      <Field label="Tagline" hint="One line under the name.">
        <input value={f.tagline} onChange={set('tagline')} maxLength={200} />
      </Field>
      <Field label="Status">
        <select value={f.status} onChange={set('status')}>
          {SOFTWARE_STATUS.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
      </Field>
      <Field label="Overview" hint="A blank line starts a new paragraph.">
        <textarea rows={6} value={f.summary} onChange={set('summary')} maxLength={4000} />
      </Field>
      <Field label="Features" hint="One per line, as Title: description">
        <textarea rows={7} value={f.features} onChange={set('features')} />
      </Field>
      <Field label="Live site link">
        <input type="url" value={f.live_url} onChange={set('live_url')} placeholder="https://" maxLength={300} />
      </Field>
      <Field label="GitHub link">
        <input type="url" value={f.repo_url} onChange={set('repo_url')} placeholder="https://github.com/…" maxLength={300} />
      </Field>
      <Field label="Private notes" hint="Clients, next steps, anything internal.">
        <textarea rows={4} value={f.notes} onChange={set('notes')} maxLength={8000} />
      </Field>
      <Field label="Order in the bar" hint="Lower numbers come first.">
        <input type="number" value={f.sort} onChange={set('sort')} min={0} max={9999} />
      </Field>
      {error && <ErrorNote error={error} />}
      <div className="danger-zone">
        <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : project ? 'Save changes' : 'Add project'}</button>
        {project && (
          <button type="button" className="link danger" onClick={del}>
            Delete project
          </button>
        )}
      </div>
    </form>
  );
}
