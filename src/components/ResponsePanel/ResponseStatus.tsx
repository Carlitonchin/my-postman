import type { ResponseData } from '../../types/request.types';

interface ResponseStatusProps {
  response: ResponseData;
}

export function ResponseStatus({ response }: ResponseStatusProps) {
  const getStatusVariant = (status: number): 'success' | 'warning' | 'error' | 'info' => {
    if (status >= 200 && status < 300) return 'success';
    if (status >= 300 && status < 400) return 'info';
    if (status >= 400 && status < 500) return 'warning';
    if (status >= 500) return 'error';
    return 'info';
  };

  const getStatusLabel = (status: number): string => {
    if (status >= 200 && status < 300) return 'OK';
    if (status >= 300 && status < 400) return 'REDIRECT';
    if (status >= 400 && status < 500) return 'CLIENT ERROR';
    if (status >= 500) return 'SERVER ERROR';
    return 'UNKNOWN';
  };

  const variant = getStatusVariant(response.status);
  const statusColor = {
    success: 'var(--success)',
    warning: 'var(--warning)',
    error: 'var(--error)',
    info: 'var(--info)',
  }[variant];

  return (
    <div style={styles.container}>
      <div style={styles.statusRow}>
        {/* Status Badge */}
        <div className={`status-badge ${variant}`}>
          <span className="status-dot" />
          <span>{response.status}</span>
        </div>

        {/* Status Label */}
        <span style={{
          ...styles.statusLabel,
          color: statusColor,
        }}>
          {getStatusLabel(response.status)}
        </span>

        {/* Status Text */}
        <span style={styles.statusText}>
          {response.statusText}
        </span>

        <div style={styles.spacer} />

        {/* Time Info */}
        <div style={styles.metric}>
          <span style={styles.metricIcon}>⏱</span>
          <span style={styles.metricValue}>{response.timeElapsed}ms</span>
        </div>

        {/* Size Info */}
        <div style={styles.metric}>
          <span style={styles.metricIcon}>⚡</span>
          <span style={styles.metricValue}>
            {new Blob([response.body]).size} B
          </span>
        </div>

        {/* Timestamp */}
        <div style={styles.metric}>
          <span style={styles.metricIcon}>◷</span>
          <span style={styles.metricValue}>
            {new Date(response.timestamp).toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '14px 20px',
    borderBottom: '1px solid var(--border-subtle)',
    background: 'var(--bg-deep)',
  },
  statusRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  statusLabel: {
    fontSize: '11px',
    fontWeight: 600,
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  statusText: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    padding: '0 8px',
    borderLeft: '1px solid var(--border-subtle)',
  },
  spacer: {
    flex: 1,
  },
  metric: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 10px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '12px',
  },
  metricIcon: {
    fontSize: '11px',
    opacity: 0.7,
  },
  metricValue: {
    fontFamily: 'var(--font-display)',
    fontWeight: 500,
    color: 'var(--text-primary)',
  },
};
