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
        <span style={styles.headerIcon}>◈</span>
        <span style={styles.headerTitle}>HEADERS</span>
        <span style={styles.headerCount}>{headers.length}</span>
        <span style={{ ...styles.expandArrow, transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
      </button>

      {isExpanded && (
        <div style={styles.content} className="entrance">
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
    borderBottom: '1px solid var(--border-subtle)',
  },
  header: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 20px',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 600,
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.1em',
    transition: 'all 0.2s ease',
  },
  headerIcon: {
    fontSize: '14px',
    color: 'var(--cyan-primary)',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'left',
  },
  headerCount: {
    fontSize: '10px',
    padding: '2px 8px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-full)',
    color: 'var(--text-muted)',
  },
  expandArrow: {
    fontSize: '10px',
    color: 'var(--text-muted)',
    transition: 'transform 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
  },
  content: {
    maxHeight: '300px',
    overflowY: 'auto',
    background: 'var(--bg-deep)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  row: {
    borderBottom: '1px solid var(--border-subtle)',
    transition: 'background 0.15s ease',
  },
  keyCell: {
    padding: '10px 20px',
    width: '35%',
    backgroundColor: 'var(--bg-card)',
    borderRight: '1px solid var(--border-subtle)',
    verticalAlign: 'top',
  },
  valueCell: {
    padding: '10px 20px',
    verticalAlign: 'top',
  },
  key: {
    fontSize: '12px',
    color: 'var(--cyan-primary)',
    fontFamily: 'var(--font-display)',
    fontWeight: 500,
    wordBreak: 'break-word',
  },
  value: {
    fontSize: '12px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-display)',
    wordBreak: 'break-word',
  },
};
