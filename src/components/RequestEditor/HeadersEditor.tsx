import { useState } from 'react';
import { useRequestContext } from '../../context/RequestContext';
import { KeyValueEditor } from '../KeyValueEditor';
import type { StoredRequest, KeyValue } from '../../types/request.types';

interface HeadersEditorProps {
  request: StoredRequest;
}

export function HeadersEditor({ request }: HeadersEditorProps) {
  const { actions } = useRequestContext();
  const [isExpanded, setIsExpanded] = useState(false);

  const handleHeadersChange = (headers: KeyValue[]) => {
    actions.updateRequest(request.id, { headers });
  };

  const addCommonHeaders = () => {
    const commonHeaders: KeyValue[] = [
      { key: 'Content-Type', value: 'application/json' },
      { key: 'Accept', value: 'application/json' },
    ];

    // Merge with existing headers, avoiding duplicates
    const existingKeys = new Set(request.headers.map(h => h.key.toLowerCase()));
    const newHeaders = [...request.headers];

    commonHeaders.forEach(header => {
      if (!existingKeys.has(header.key.toLowerCase())) {
        newHeaders.push(header);
      }
    });

    actions.updateRequest(request.id, { headers: newHeaders });
  };

  return (
    <div style={styles.container}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={styles.header}
      >
        <span style={styles.headerTitle}>Headers</span>
        <div style={styles.headerRight}>
          <span style={styles.count}>{request.headers.length}</span>
          <span style={styles.expandArrow}>{isExpanded ? '▼' : '▶'}</span>
        </div>
      </button>
      {isExpanded && (
        <div style={styles.content}>
          <button onClick={addCommonHeaders} style={styles.commonButton}>
            + Add Common Headers
          </button>
          <KeyValueEditor
            items={request.headers}
            onChange={handleHeadersChange}
            placeholderKey="Header name"
            placeholderValue="Header value"
          />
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
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  count: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    backgroundColor: 'var(--bg-tertiary)',
    padding: '2px 8px',
    borderRadius: '10px',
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
  commonButton: {
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--accent)',
    cursor: 'pointer',
    fontSize: '13px',
    alignSelf: 'flex-start',
  },
};
