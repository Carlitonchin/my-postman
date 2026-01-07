import { useState } from 'react';
import { useRequestContext } from '../../context/RequestContext';
import { KeyValueEditor } from '../KeyValueEditor';
import type { StoredRequest, KeyValue } from '../../types/request.types';

interface QueryParamsEditorProps {
  request: StoredRequest;
}

export function QueryParamsEditor({ request }: QueryParamsEditorProps) {
  const { actions } = useRequestContext();
  const [isExpanded, setIsExpanded] = useState(false);

  const handleParamsChange = (queryParams: KeyValue[]) => {
    actions.updateRequest(request.id, { queryParams });
  };

  // Build full URL with query params for preview
  const getFullUrl = (): string => {
    let url = request.url || '';
    const validParams = request.queryParams.filter(p => p.key && p.value);

    if (validParams.length > 0) {
      const searchParams = new URLSearchParams();
      validParams.forEach(p => searchParams.append(p.key, p.value));
      url += (url.includes('?') ? '&' : '?') + searchParams.toString();
    }

    return url;
  };

  return (
    <div style={styles.container}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={styles.header}
      >
        <span style={styles.headerTitle}>Query Params</span>
        <div style={styles.headerRight}>
          <span style={styles.count}>{request.queryParams.length}</span>
          <span style={styles.expandArrow}>{isExpanded ? '▼' : '▶'}</span>
        </div>
      </button>
      {isExpanded && (
        <div style={styles.content}>
          <div style={styles.preview}>
            <span style={styles.previewLabel}>Full URL:</span>
            <code style={styles.previewUrl}>{getFullUrl() || '(No URL set)'}</code>
          </div>
          <KeyValueEditor
            items={request.queryParams}
            onChange={handleParamsChange}
            placeholderKey="Param name"
            placeholderValue="Param value"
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
  preview: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  previewLabel: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  previewUrl: {
    fontSize: '12px',
    color: 'var(--text-primary)',
    backgroundColor: 'var(--bg-tertiary)',
    padding: '8px 12px',
    borderRadius: '4px',
    wordBreak: 'break-all',
    fontFamily: 'monospace',
  },
};
