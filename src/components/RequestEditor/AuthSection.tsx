import { useState } from 'react';
import { useRequestContext } from '../../context/RequestContext';
import type { StoredRequest } from '../../types/request.types';

interface AuthSectionProps {
  request: StoredRequest;
}

export function AuthSection({ request }: AuthSectionProps) {
  const { actions } = useRequestContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showToken, setShowToken] = useState(false);

  const handleTokenChange = (value: string) => {
    actions.updateRequest(request.id, { authToken: value });
    // Update headers to include Authorization
    const existingAuthIndex = request.headers.findIndex(h => h.key.toLowerCase() === 'authorization');
    const newHeaders = [...request.headers];

    if (value) {
      const authHeader = `Bearer ${value}`;
      if (existingAuthIndex >= 0) {
        newHeaders[existingAuthIndex] = { key: 'Authorization', value: authHeader };
      } else {
        newHeaders.push({ key: 'Authorization', value: authHeader });
      }
    } else if (existingAuthIndex >= 0) {
      newHeaders.splice(existingAuthIndex, 1);
    }

    actions.updateRequest(request.id, { headers: newHeaders });
  };

  const hasAuth = request.authToken || request.headers.some(h => h.key.toLowerCase() === 'authorization');

  return (
    <div style={styles.container}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={styles.header}
      >
        <span style={styles.headerTitle}>
          Authorization {hasAuth && <span style={styles.indicator}>•</span>}
        </span>
        <span style={styles.expandArrow}>{isExpanded ? '▼' : '▶'}</span>
      </button>
      {isExpanded && (
        <div style={styles.content}>
          <label style={styles.label}>Bearer Token</label>
          <div style={styles.inputGroup}>
            <input
              type={showToken ? 'text' : 'password'}
              value={request.authToken}
              onChange={e => handleTokenChange(e.target.value)}
              placeholder="Enter bearer token"
              style={styles.input}
            />
            <button
              onClick={() => setShowToken(!showToken)}
              style={styles.toggleButton}
              title={showToken ? 'Hide' : 'Show'}
            >
              {showToken ? '👁️' : '👁️‍🗨️'}
            </button>
            {request.authToken && (
              <button
                onClick={() => handleTokenChange('')}
                style={styles.clearButton}
                title="Clear token"
              >
                Clear
              </button>
            )}
          </div>
          {request.headers.some(h => h.key.toLowerCase() === 'authorization' && h.value) && (
            <div style={styles.preview}>
              <span style={styles.previewLabel}>Authorization header will be sent:</span>
              <code style={styles.previewCode}>Authorization: Bearer ***</code>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    border: '1px solid var(--border)',
    borderRadius: '4px',
    backgroundColor: 'var(--bg-secondary)',
    overflow: 'hidden',
  },
  header: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 500,
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  indicator: {
    color: 'var(--accent)',
    fontSize: '20px',
    lineHeight: 1,
  },
  expandArrow: {
    fontSize: '10px',
    color: 'var(--text-secondary)',
  },
  content: {
    padding: '0 16px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  label: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  inputGroup: {
    display: 'flex',
    gap: '8px',
  },
  input: {
    flex: 1,
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontFamily: 'monospace',
  },
  toggleButton: {
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '14px',
  },
  clearButton: {
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--warning)',
    cursor: 'pointer',
    fontSize: '13px',
  },
  preview: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  previewLabel: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
  },
  previewCode: {
    fontSize: '12px',
    color: 'var(--success)',
    backgroundColor: 'var(--bg-tertiary)',
    padding: '4px 8px',
    borderRadius: '4px',
  },
};
