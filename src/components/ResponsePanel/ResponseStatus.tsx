import type { ResponseData } from '../../types/request.types';

interface ResponseStatusProps {
  response: ResponseData;
}

export function ResponseStatus({ response }: ResponseStatusProps) {
  const getStatusColor = (status: number): string => {
    if (status >= 200 && status < 300) return 'var(--success)';
    if (status >= 300 && status < 400) return 'var(--accent)';
    if (status >= 400 && status < 500) return 'var(--warning)';
    if (status >= 500) return 'var(--error)';
    return 'var(--text-secondary)';
  };

  const getStatusLabel = (status: number): string => {
    if (status >= 200 && status < 300) return 'Success';
    if (status >= 300 && status < 400) return 'Redirect';
    if (status >= 400 && status < 500) return 'Client Error';
    if (status >= 500) return 'Server Error';
    return 'Unknown';
  };

  return (
    <div style={styles.container}>
      <div style={styles.statusRow}>
        <div
          style={{
            ...styles.statusBadge,
            backgroundColor: getStatusColor(response.status),
          }}
        >
          <span style={styles.statusCode}>{response.status}</span>
          <span style={styles.statusText}>{response.statusText}</span>
        </div>
        <span style={styles.statusLabel}>{getStatusLabel(response.status)}</span>
        <div style={styles.spacer} />
        <div style={styles.timeInfo}>
          <span style={styles.timeLabel}>Time:</span>
          <span style={styles.timeValue}>{response.timeElapsed}ms</span>
        </div>
        <div style={styles.timeInfo}>
          <span style={styles.timeLabel}>Size:</span>
          <span style={styles.timeValue}>
            {new Blob([response.body]).size} bytes
          </span>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '16px 20px',
    borderBottom: '1px solid var(--border)',
  },
  statusRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px',
    borderRadius: '4px',
    fontWeight: 500,
  },
  statusCode: {
    fontSize: '16px',
    color: 'white',
  },
  statusText: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  statusLabel: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  spacer: {
    flex: 1,
  },
  timeInfo: {
    display: 'flex',
    gap: '4px',
    fontSize: '13px',
  },
  timeLabel: {
    color: 'var(--text-secondary)',
  },
  timeValue: {
    color: 'var(--text-primary)',
    fontWeight: 500,
  },
};
