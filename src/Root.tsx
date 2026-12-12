import { Suspense, lazy, useSyncExternalStore } from 'react'
import App from './App.tsx'

// The admin dashboard lives at #/admin. It isn't linked anywhere, and it's
// loaded only when opened, so the counter page doesn't download Firebase Auth.
// Access is enforced by the database rules, not by keeping the URL quiet.
const AdminApp = lazy(() => import('./admin/AdminApp.tsx'))
// The paath timing tool writes nothing to the database, so it needs no sign-in.
const TimingTool = lazy(() => import('./admin/TimingTool.tsx'))

type Route = 'counter' | 'admin' | 'timing'

const currentRoute = (): Route => {
  const hash = window.location.hash
  if (/^#\/admin\/timing\/?$/.test(hash)) return 'timing'
  if (/^#\/admin\/?$/.test(hash)) return 'admin'
  return 'counter'
}

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** Shows the counter, the admin dashboard at #/admin, or the timing tool at #/admin/timing. */
export default function Root() {
  const route = useSyncExternalStore(subscribeToHash, currentRoute)
  if (route === 'counter') return <App />
  return <Suspense fallback={null}>{route === 'admin' ? <AdminApp /> : <TimingTool />}</Suspense>
}
