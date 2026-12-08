import { useEffect, useState, useSyncExternalStore } from 'react';
import { auth } from './lib/api';
import Login from './pages/Login';
import Overview from './pages/Overview';
import Leads from './pages/Leads';
import Tenders from './pages/Tenders';
import FollowUps from './pages/FollowUps';
import Proposals from './pages/Proposals';
import Visitors from './pages/Visitors';
import Software from './pages/Software';
import type { PageId } from './components/Shell';

/** Hash routes: #/leads, #/leads/<id>, #/tenders?tab=closing, … */
function useHash() {
  const [hash, setHash] = useState(() => location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?');
  const [page, id] = path.split('/');
  // old #/tasks links land on Follow-ups
  const pg = page === 'tasks' ? 'followups' : page;
  return { page: (pg || 'overview') as PageId, id: id ? decodeURIComponent(id) : null, query: new URLSearchParams(query) };
}

function NotAdmin() {
  return (
    <div className="login">
      <div className="login-card">
        <h1>No admin access</h1>
        <p>
          You are signed in as <strong>{auth.email}</strong>, but this account isn't set up as a Vivanet admin.
        </p>
        <p className="faint small">An admin can add your email to the admins table in Supabase.</p>
        <button className="btn btn-soft" onClick={() => auth.signOut()}>
          Sign out
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const signedIn = useSyncExternalStore(auth.subscribe, auth.signedIn);
  const { page, id, query } = useHash();
  const [admin, setAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    if (!signedIn) return setAdmin(null);
    auth.isAdmin().then(setAdmin, () => setAdmin(null));
  }, [signedIn]);
  if (!signedIn) return <Login />;
  if (admin === false) return <NotAdmin />;
  switch (page) {
    case 'leads':
      return <Leads openId={id} startNew={query.get('new') === '1'} />;
    case 'tenders':
      return <Tenders openId={id} tab={query.get('tab')} />;
    case 'proposals':
      return <Proposals />;
    case 'followups':
      return <FollowUps />;
    case 'software':
      return <Software slug={id} edit={query.get('edit') === '1'} />;
    case 'visitors':
      return <Visitors />;
    default:
      return <Overview />;
  }
}
