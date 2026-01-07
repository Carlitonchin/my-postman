import { useState } from 'react';
import { highlightJson } from '../../utils/json-formatter';
import type { ResponseData } from '../../types/request.types';

interface ResponseBodyProps {
  response: ResponseData;
}

type TabType = 'body' | 'preview';

export function ResponseBody({ response }: ResponseBodyProps) {
  const [activeTab, setActiveTab] = useState<TabType>('body');

  const getContentType = (): string => {
    const contentType = response.headers['content-type'] || '';
    return contentType.split(';')[0].trim();
  };

  const isJson = getContentType().includes('application/json');
  const isHtml = getContentType().includes('text/html');

  const renderBody = () => {
    if (!response.body) {
      return <div style={styles.emptyBody}>Empty response body</div>;
    }

    // Try to parse as JSON for syntax highlighting
    if (isJson || isJsonContent(response.body)) {
      try {
        const highlighted = highlightJson(response.body);
        return (
          <pre
            style={styles.codeBlock}
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        );
      } catch {
        // Fall through to plain text
      }
    }

    // Plain text display
    return <pre style={styles.codeBlock}>{response.body}</pre>;
  };

  const isJsonContent = (content: string): boolean => {
    const trimmed = content.trim();
    return (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
           (trimmed.startsWith('[') && trimmed.endsWith(']'));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.tabs}>
          <button
            onClick={() => setActiveTab('body')}
            style={{
              ...styles.tab,
              ...(activeTab === 'body' ? styles.tabActive : {}),
            }}
          >
            Body
          </button>
          {isHtml && (
            <button
              onClick={() => setActiveTab('preview')}
              style={{
                ...styles.tab,
                ...(activeTab === 'preview' ? styles.tabActive : {}),
              }}
            >
              Preview
            </button>
          )}
        </div>
        <span style={styles.contentType}>{getContentType()}</span>
      </div>

      <div style={styles.content}>
        {activeTab === 'body' && renderBody()}
        {activeTab === 'preview' && isHtml && (
          <iframe
            srcDoc={response.body}
            style={styles.iframe}
            title="Preview"
            sandbox=""
          />
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
  },
  tab: {
    padding: '6px 12px',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: '13px',
    borderRadius: '4px',
  },
  tabActive: {
    backgroundColor: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
  },
  contentType: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    fontFamily: 'monospace',
  },
  content: {
    flex: 1,
    overflow: 'auto',
    padding: '16px 20px',
  },
  codeBlock: {
    margin: 0,
    padding: '16px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontFamily: 'monospace',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    overflow: 'auto',
  },
  emptyBody: {
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: '40px',
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    backgroundColor: 'white',
  },
};
