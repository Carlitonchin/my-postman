import { useState } from 'react';
import { useRequestContext } from '../../../context/RequestContext';
import type { StoredRequest, BodyType } from '../../../types/request.types';
import { JsonEditor } from './JsonEditor';
import { FormDataEditor } from './FormDataEditor';
import { RawTextEditor } from './RawTextEditor';

const BODY_TYPES: { value: BodyType; label: string }[] = [
  { value: 'json', label: 'JSON' },
  { value: 'form-data', label: 'Form Data' },
  { value: 'raw-text', label: 'Raw Text' },
];

const METHODS_WITH_BODY = ['POST', 'PUT', 'PATCH'];

interface BodyEditorProps {
  request: StoredRequest;
}

export function BodyEditor({ request }: BodyEditorProps) {
  const { actions } = useRequestContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const hasBody = METHODS_WITH_BODY.includes(request.method);

  if (!hasBody) {
    return null;
  }

  const handleBodyTypeChange = (bodyType: BodyType) => {
    actions.updateRequest(request.id, { bodyType });
  };

  const handleBodyContentChange = (bodyContent: string) => {
    actions.updateRequest(request.id, { bodyContent });
  };

  return (
    <div style={styles.container}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={styles.header}
      >
        <span style={styles.headerTitle}>Request Body</span>
        <span style={styles.expandArrow}>{isExpanded ? '▼' : '▶'}</span>
      </button>
      {isExpanded && (
        <div style={styles.content}>
          <div style={styles.typeSelector}>
            {BODY_TYPES.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => handleBodyTypeChange(value)}
                style={{
                  ...styles.typeButton,
                  ...(request.bodyType === value ? styles.typeButtonActive : {}),
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {request.bodyType === 'json' && (
            <JsonEditor content={request.bodyContent} onChange={handleBodyContentChange} />
          )}
          {request.bodyType === 'form-data' && (
            <FormDataEditor request={request} onContentChange={handleBodyContentChange} />
          )}
          {request.bodyType === 'raw-text' && (
            <RawTextEditor content={request.bodyContent} onChange={handleBodyContentChange} />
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
  typeSelector: {
    display: 'flex',
    gap: '4px',
  },
  typeButton: {
    padding: '6px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '13px',
  },
  typeButtonActive: {
    backgroundColor: 'var(--accent)',
    borderColor: 'var(--accent)',
    color: 'white',
  },
};
