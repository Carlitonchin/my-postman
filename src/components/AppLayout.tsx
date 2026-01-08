import { useRequestContext } from '../context/RequestContext';
import { RequestTabs } from './RequestTabs';
import { RequestEditor } from './RequestEditor/RequestEditor';
import { ResponsePanel } from './ResponsePanel/ResponsePanel';

export function AppLayout() {
  const { state } = useRequestContext();
  const activeRequest = state.requests.find(req => req.id === state.activeRequestId);

  return (
    <>
      {/* Animated Grid Background */}
      <div className="animated-grid" />

      {/* Main Container */}
      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header} className="entrance">
          <div style={styles.logoContainer}>
            <h1 style={styles.title}>
              <span style={styles.titlePrefix}>my</span>postman
            </h1>
            <span style={styles.version}>v0.0.0</span>
          </div>
        </header>

        {/* Main Content */}
        <main style={styles.main}>
          {/* Left Panel - Request Configuration */}
          <div style={styles.leftPanel} className="entrance entrance-stagger-1">
            <RequestTabs />
            {activeRequest && <RequestEditor requestId={activeRequest.id} />}
          </div>

          {/* Right Panel - Response Display */}
          <div style={styles.rightPanel} className="entrance entrance-stagger-2">
            <ResponsePanel request={activeRequest} isSending={state.isSending} />
          </div>
        </main>
      </div>
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    zIndex: 1,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 24px',
    background: 'var(--glass-bg)',
    backdropFilter: 'blur(20px) saturate(180%)',
    borderBottom: '1px solid var(--glass-border)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  title: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 600,
    fontFamily: 'var(--font-display)',
    letterSpacing: '-0.02em',
    background: 'linear-gradient(135deg, var(--text-bright) 0%, var(--cyan-primary) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  titlePrefix: {
    color: 'var(--text-secondary)',
    WebkitTextFillColor: 'var(--text-secondary)',
  },
  version: {
    fontSize: '11px',
    fontFamily: 'var(--font-display)',
    color: 'var(--text-muted)',
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    padding: '4px 8px',
    background: 'var(--bg-deep)',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border-default)',
  },
  main: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
    gap: '1px',
    background: 'var(--border-subtle)',
  },
  leftPanel: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--bg-void)',
  },
  rightPanel: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--bg-void)',
  },
};
