import { useState } from 'react';
import type { KeyValue } from '../types/request.types';

interface KeyValueEditorProps {
  items: KeyValue[];
  onChange: (items: KeyValue[]) => void;
  placeholderKey?: string;
  placeholderValue?: string;
  enableFileUpload?: boolean;
}

export function KeyValueEditor({
  items,
  onChange,
  placeholderKey = 'Key',
  placeholderValue = 'Value',
  enableFileUpload = false,
}: KeyValueEditorProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const updateItem = (index: number, field: 'key' | 'value', value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange(newItems);
  };

  const addItem = () => {
    onChange([...items, { key: '', value: '' }]);
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
    if (focusedIndex === index) {
      setFocusedIndex(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addItem();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (items.length > 1) {
        removeItem(index);
      }
    }
  };

  return (
    <div style={styles.container}>
      {items.map((item, index) => (
        <div key={index} style={styles.row}>
          <input
            type="text"
            value={item.key}
            onChange={e => updateItem(index, 'key', e.target.value)}
            onKeyDown={e => handleKeyDown(e, index)}
            onFocus={() => setFocusedIndex(index)}
            placeholder={placeholderKey}
            style={styles.input}
          />
          <input
            type={enableFileUpload && item.value.startsWith('file:') ? 'text' : 'text'}
            value={item.value}
            onChange={e => updateItem(index, 'value', e.target.value)}
            onKeyDown={e => handleKeyDown(e, index)}
            onFocus={() => setFocusedIndex(index)}
            placeholder={placeholderValue}
            style={styles.input}
          />
          {enableFileUpload && (
            <input
              type="file"
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) {
                  updateItem(index, 'value', `file:${file.name}`);
                }
              }}
              style={styles.fileInput}
            />
          )}
          <button
            onClick={() => removeItem(index)}
            disabled={items.length === 1}
            style={{
              ...styles.deleteButton,
              ...(items.length === 1 ? styles.deleteButtonDisabled : {}),
            }}
            title="Remove row"
          >
            ×
          </button>
        </div>
      ))}
      <button onClick={addItem} style={styles.addButton}>
        + Add Row
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  row: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    minWidth: 0,
  },
  fileInput: {
    padding: '4px 8px',
    fontSize: '12px',
  },
  deleteButton: {
    padding: '4px 10px',
    backgroundColor: 'transparent',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '18px',
    lineHeight: 1,
    minWidth: '32px',
    height: '36px',
  },
  deleteButtonDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
  addButton: {
    padding: '8px 12px',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '13px',
    alignSelf: 'flex-start',
  },
};
