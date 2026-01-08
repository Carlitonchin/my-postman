import { KeyValueEditor } from '../../KeyValueEditor';
import type { StoredRequest, KeyValue } from '../../../types/request.types';

interface FormDataEditorProps {
  request: StoredRequest;
  onContentChange: (content: string) => void;
}

export function FormDataEditor({ request, onContentChange }: FormDataEditorProps) {
  // Parse bodyContent to get form data items
  const getFormDataItems = (): KeyValue[] => {
    try {
      if (!request.bodyContent) return [{ key: '', value: '' }];
      const parsed = JSON.parse(request.bodyContent);
      return Array.isArray(parsed) ? parsed : [{ key: '', value: '' }];
    } catch {
      return [{ key: '', value: '' }];
    }
  };

  const handleItemsChange = (items: KeyValue[]) => {
    // Store form data as JSON array
    const validItems = items.filter(item => item.key);
    onContentChange(JSON.stringify(validItems));
  };

  return (
    <div style={styles.container}>
      <div style={styles.hint}>
        Add key-value pairs. For file uploads, use the file input next to each value.
      </div>
      <KeyValueEditor
        items={getFormDataItems()}
        onChange={handleItemsChange}
        placeholderKey="Field name"
        placeholderValue="Field value"
        enableFileUpload={true}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  hint: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    borderRadius: '4px',
    border: '1px solid var(--border)',
  },
};
