import { ResponseStatus } from './ResponseStatus';
import { ResponseHeaders } from './ResponseHeaders';
import { ResponseBody } from './ResponseBody';
import type { StoredRequest } from '../../types/request.types';

interface ResponsePanelProps {
  request: StoredRequest | undefined;
  isSending: boolean;
}

export function ResponsePanel({ request, isSending }: ResponsePanelProps) {
  if (isSending) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingContainer} className="entrance">
          <div style={styles.spinner} />
          <p style={styles.loadingText}>Transmitting request...</p>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState} className="entrance">
          <div style={styles.emptyIcon}>○</div>
          <p style={styles.emptyText}>No request selected</p>
          <p style={styles.emptyHint}>Select or create a request to get started</p>
        </div>
      </div>
    );
  }

  const response = request.lastResponse;

  if (!response) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState} className="entrance">
          <div style={styles.emptyIcon}>⚡</div>
          <p style={styles.emptyText}>Ready to send</p>
          <p style={styles.emptyHint}>Configure your request and click SEND</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header} className="entrance">
        <h2 style={styles.headerTitle}>RESPONSE</h2>
        <div style={styles.headerDivider} />
      </div>

      {/* Scrollable Content Area */}
      <div style={styles.scrollableContent}>
        <div className="entrance entrance-stagger-1">
          <ResponseStatus response={response} />
        </div>
        <div className="entrance entrance-stagger-2">
          <ResponseHeaders response={response} />
        </div>
        <div className="entrance entrance-stagger-3" style={styles.bodyWrapper}>
          <ResponseBody response={response} />
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backgroundColor: 'var(--bg-void)',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 20px',
    borderBottom: '1px solid var(--border-subtle)',
    flexShrink: 0,
  },
  headerTitle: {
    margin: 0,
    fontSize: '12px',
    fontWeight: 600,
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.15em',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
  },
  headerDivider: {
    flex: 1,
    height: '1px',
    background: 'linear-gradient(90deg, var(--border-subtle), transparent)',
  },
  scrollableContent: {
    flex: 1,
    overflowY: 'auto',
    overflowX: 'hidden',
  },
  bodyWrapper: {
    height: '100%',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    gap: '20px',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '3px solid var(--border-default)',
    borderTopColor: 'var(--cyan-primary)',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    boxShadow: '0 0 24px var(--cyan-dim)',
  },
  loadingText: {
    margin: 0,
    color: 'var(--text-secondary)',
    fontSize: '14px',
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.05em',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    gap: '12px',
    padding: '20px',
  },
  emptyIcon: {
    fontSize: '48px',
    opacity: 0.3,
    marginBottom: '8px',
  },
  emptyText: {
    margin: 0,
    fontSize: '16px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-display)',
    fontWeight: 500,
  },
  emptyHint: {
    margin: 0,
    fontSize: '13px',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-body)',
  },
};
