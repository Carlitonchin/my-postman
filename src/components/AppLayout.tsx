import { useRequestContext } from '../context/RequestContext';
import { RequestTabs } from './RequestTabs';
import { RequestEditor } from './RequestEditor/RequestEditor';
import { ResponsePanel } from './ResponsePanel/ResponsePanel';

export function AppLayout() {
  const { state } = useRequestContext();
  const activeRequest = state.requests.find(req => req.id === state.activeRequestId);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>my-postman</h1>
      </header>
      <main style={styles.main}>
        <div style={styles.leftPanel}>
          <RequestTabs />
          {activeRequest && <RequestEditor requestId={activeRequest.id} />}
        </div>
        <div style={styles.rightPanel}>
          <ResponsePanel request={activeRequest} isSending={state.isSending} />
        </div>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  header: {
    padding: '16px 20px',
    backgroundColor: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
  },
  title: {
    margin: 0,
    fontSize: '20px',
    fontWeight: 600,
    color: 'var(--accent)',
  },
  main: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  leftPanel: {
    flex: 1,
    minWidth: 0,
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
  },
  rightPanel: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
  },
};
