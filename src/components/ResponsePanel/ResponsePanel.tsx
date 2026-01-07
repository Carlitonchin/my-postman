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
        <div style={styles.loadingContainer}>
          <div style={styles.spinner} />
          <p style={styles.loadingText}>Sending request...</p>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState}>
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
        <div style={styles.emptyState}>
          <p style={styles.emptyText}>No response yet</p>
          <p style={styles.emptyHint}>Click "Send" to execute the request</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.headerTitle}>Response</h2>
      </div>
      <ResponseStatus response={response} />
      <ResponseHeaders response={response} />
      <ResponseBody response={response} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backgroundColor: 'var(--bg-primary)',
  },
  header: {
    padding: '16px 20px',
    borderBottom: '1px solid var(--border)',
  },
  headerTitle: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    gap: '16px',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid var(--border)',
    borderTopColor: 'var(--accent)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    margin: 0,
    color: 'var(--text-secondary)',
    fontSize: '14px',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    gap: '8px',
  },
  emptyText: {
    margin: 0,
    fontSize: '16px',
    color: 'var(--text-secondary)',
  },
  emptyHint: {
    margin: 0,
    fontSize: '14px',
    color: 'var(--text-secondary)',
    opacity: 0.7,
  },
};
