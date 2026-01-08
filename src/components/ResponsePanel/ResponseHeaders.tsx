import { useState } from 'react';
import type { ResponseData } from '../../types/request.types';

interface ResponseHeadersProps {
  response: ResponseData;
}

export function ResponseHeaders({ response }: ResponseHeadersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const headers = Object.entries(response.headers);

  return (
    <div style={styles.container}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={styles.header}
      >
        <span style={styles.headerTitle}>Headers</span>
        <span style={styles.expandArrow}>{isExpanded ? '▼' : '▶'}</span>
      </button>
      {isExpanded && (
        <div style={styles.content}>
          <table style={styles.table}>
            <tbody>
              {headers.map(([key, value]) => (
                <tr key={key} style={styles.row}>
                  <td style={styles.keyCell}>
                    <span style={styles.key}>{key}</span>
                  </td>
                  <td style={styles.valueCell}>
                    <span style={styles.value}>{value}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    borderBottom: '1px solid var(--border)',
  },
  header: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: 'var(--bg-secondary)',
    border: 'none',
    borderBottom: '1px solid var(--border)',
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
  expandArrow: {
    fontSize: '10px',
    color: 'var(--text-secondary)',
  },
  content: {
    maxHeight: '300px',
    overflowY: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  row: {
    borderBottom: '1px solid var(--border)',
  },
  keyCell: {
    padding: '8px 20px',
    width: '30%',
    backgroundColor: 'var(--bg-tertiary)',
    borderRight: '1px solid var(--border)',
    verticalAlign: 'top',
  },
  valueCell: {
    padding: '8px 20px',
    verticalAlign: 'top',
  },
  key: {
    fontSize: '13px',
    color: 'var(--accent)',
    fontFamily: 'monospace',
    wordBreak: 'break-word',
  },
  value: {
    fontSize: '13px',
    color: 'var(--text-primary)',
    fontFamily: 'monospace',
    wordBreak: 'break-word',
  },
};
