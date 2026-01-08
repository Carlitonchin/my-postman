import { useState } from 'react';
import { useRequestContext } from '../../../context/RequestContext';
import { validateJson, prettifyJson } from '../../../utils/json-formatter';

interface JsonEditorProps {
  content: string;
  onChange: (content: string) => void;
}

export function JsonEditor({ content, onChange }: JsonEditorProps) {
  const { state } = useRequestContext();
  const [error, setError] = useState<string | null>(null);

  const handleValidate = () => {
    const result = validateJson(content || '{}');
    if (result.valid) {
      setError(null);
      return true;
    } else {
      setError(result.error || 'Invalid JSON');
      return false;
    }
  };

  const handlePrettify = () => {
    if (handleValidate()) {
      const formatted = prettifyJson(content || '{}');
      onChange(formatted);
    }
  };

  const handleChange = (value: string) => {
    onChange(value);
    setError(null);
  };

  // Auto-set Content-Type header when JSON editor is used
  const activeRequest = state.requests.find(r => r.id === state.activeRequestId);
  if (activeRequest && activeRequest.bodyType === 'json') {
    const hasContentType = activeRequest.headers.some(h => h.key.toLowerCase() === 'content-type');
    if (!hasContentType) {
      const { actions } = useRequestContext();
      actions.updateRequest(activeRequest.id, {
        headers: [...activeRequest.headers, { key: 'Content-Type', value: 'application/json' }],
      });
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.toolbar}>
        <button onClick={handleValidate} style={styles.toolbarButton}>
          Validate
        </button>
        <button onClick={handlePrettify} style={styles.toolbarButton}>
          Prettify
        </button>
        {error && (
          <button onClick={() => setError(null)} style={styles.clearErrorButton}>
            Clear Error
          </button>
        )}
      </div>
      {error && <div style={styles.error}>{error}</div>}
      <textarea
        value={content}
        onChange={e => handleChange(e.target.value)}
        onBlur={handleValidate}
        placeholder='{"key": "value"}'
        style={{
          ...styles.textarea,
          ...(error ? styles.textareaError : {}),
        }}
        spellCheck={false}
      />
      <div style={styles.hint}>
        Tip: Press Ctrl+Enter to format, valid JSON will be auto-detected
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  toolbar: {
    display: 'flex',
    gap: '8px',
  },
  toolbarButton: {
    padding: '6px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    fontSize: '12px',
  },
  clearErrorButton: {
    padding: '6px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--warning)',
    cursor: 'pointer',
    fontSize: '12px',
  },
  error: {
    padding: '8px 12px',
    backgroundColor: 'rgba(244, 135, 113, 0.1)',
    border: '1px solid var(--error)',
    borderRadius: '4px',
    color: 'var(--error)',
    fontSize: '13px',
  },
  textarea: {
    width: '100%',
    minHeight: '200px',
    padding: '12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontFamily: 'monospace',
    resize: 'vertical',
    outline: 'none',
  },
  textareaError: {
    borderColor: 'var(--error)',
  },
  hint: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
  },
};
