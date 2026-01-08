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
      return (
        <div style={styles.emptyBody}>
          <span style={styles.emptyIcon}>∅</span>
          <span>Empty response body</span>
        </div>
      );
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
      {/* Tab Header */}
      <div style={styles.header}>
        <div style={styles.tabs}>
          <button
            onClick={() => setActiveTab('body')}
            style={{
              ...styles.tab,
              ...(activeTab === 'body' ? styles.tabActive : styles.tabInactive),
            }}
          >
            <span style={styles.tabIcon}>⚡</span>
            BODY
          </button>
          {isHtml && (
            <button
              onClick={() => setActiveTab('preview')}
              style={{
                ...styles.tab,
                ...(activeTab === 'preview' ? styles.tabActive : styles.tabInactive),
              }}
            >
              <span style={styles.tabIcon}>◐</span>
              PREVIEW
            </button>
          )}
        </div>

        {/* Content Type Badge */}
        <div style={styles.contentType}>
          <span style={styles.contentTypeLabel}>TYPE</span>
          <span style={styles.contentTypeValue}>{getContentType()}</span>
        </div>
      </div>

      {/* Content Area */}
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
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
    backgroundColor: 'var(--bg-deep)',
    borderBottom: '1px solid var(--border-subtle)',
    flexShrink: 0,
  },
  tabs: {
    display: 'flex',
    gap: '2px',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '12px 16px',
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    cursor: 'pointer',
    fontSize: '11px',
    fontWeight: 600,
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.1em',
    transition: 'all 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
  },
  tabInactive: {
    color: 'var(--text-muted)',
    borderBottomColor: 'transparent',
  },
  tabActive: {
    color: 'var(--cyan-primary)',
    borderBottomColor: 'var(--cyan-primary)',
  },
  tabIcon: {
    fontSize: '12px',
    opacity: 0.7,
  },
  contentType: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-sm)',
  },
  contentTypeLabel: {
    fontSize: '10px',
    fontWeight: 600,
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.1em',
    color: 'var(--text-muted)',
  },
  contentTypeValue: {
    fontSize: '11px',
    fontFamily: 'var(--font-display)',
    color: 'var(--text-primary)',
  },
  content: {
    padding: '16px',
  },
  codeBlock: {
    margin: 0,
    padding: '20px',
    backgroundColor: 'var(--bg-deep)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontFamily: 'var(--font-display)',
    lineHeight: '1.7',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    overflow: 'auto',
  },
  emptyBody: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    padding: '60px',
    color: 'var(--text-muted)',
    fontSize: '14px',
  },
  emptyIcon: {
    fontSize: '48px',
    opacity: 0.3,
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'white',
  },
};
