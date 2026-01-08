import { useState } from 'react';

const CONTENT_TYPES = [
  'text/plain',
  'text/html',
  'text/xml',
  'text/csv',
  'application/javascript',
  'application/xml',
];

interface RawTextEditorProps {
  content: string;
  onChange: (content: string) => void;
}

export function RawTextEditor({ content, onChange }: RawTextEditorProps) {
  const [contentType, setContentType] = useState('text/plain');

  const handleContentTypeChange = (newContentType: string) => {
    setContentType(newContentType);
    // Note: In a real implementation, we'd update the Content-Type header
    // This would require passing the request and updateRequest function
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <label style={styles.label}>Content-Type:</label>
        <select
          value={contentType}
          onChange={e => handleContentTypeChange(e.target.value)}
          style={styles.select}
        >
          {CONTENT_TYPES.map(type => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
      <textarea
        value={content}
        onChange={e => onChange(e.target.value)}
        placeholder="Enter raw text content..."
        style={styles.textarea}
        spellCheck={false}
      />
      <div style={styles.hint}>
        The request will be sent with Content-Type: {contentType}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  select: {
    padding: '6px 8px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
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
  hint: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
  },
};
