import { useState } from 'react';
import { useRequestContext } from '../../context/RequestContext';
import type { StoredRequest, HTTPMethod } from '../../types/request.types';

const HTTP_METHODS: HTTPMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

interface UrlBarProps {
  request: StoredRequest;
}

export function UrlBar({ request }: UrlBarProps) {
  const { actions, state } = useRequestContext();
  const [showMethodDropdown, setShowMethodDropdown] = useState(false);

  const handleSend = () => {
    if (request.url) {
      actions.sendRequest(request.id);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.bar}>
        <div style={styles.methodSelector}>
          <button
            onClick={() => setShowMethodDropdown(!showMethodDropdown)}
            style={{
              ...styles.methodButton,
              ...(showMethodDropdown ? styles.methodButtonActive : {}),
            }}
          >
            {request.method}
            <span style={styles.dropdownArrow}>▼</span>
          </button>
          {showMethodDropdown && (
            <div style={styles.dropdown}>
              {HTTP_METHODS.map(method => (
                <button
                  key={method}
                  onClick={() => {
                    actions.updateRequest(request.id, { method });
                    setShowMethodDropdown(false);
                  }}
                  style={{
                    ...styles.dropdownItem,
                    ...(method === request.method ? styles.dropdownItemSelected : {}),
                  }}
                >
                  {method}
                </button>
              ))}
            </div>
          )}
        </div>

        <input
          type="text"
          value={request.url}
          onChange={e => actions.updateRequest(request.id, { url: e.target.value })}
          onKeyDown={handleKeyDown}
          placeholder="Enter URL (e.g., https://api.example.com/users)"
          style={styles.urlInput}
        />

        <button
          onClick={handleSend}
          disabled={!request.url || state.isSending}
          style={{
            ...styles.sendButton,
            ...((!request.url || state.isSending) ? styles.sendButtonDisabled : {}),
          }}
        >
          {state.isSending ? '...' : 'Send'}
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '16px',
    borderBottom: '1px solid var(--border)',
  },
  bar: {
    display: 'flex',
    gap: '8px',
    alignItems: 'stretch',
  },
  methodSelector: {
    position: 'relative',
  },
  methodButton: {
    padding: '10px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    minWidth: '80px',
    justifyContent: 'center',
  },
  methodButtonActive: {
    borderColor: 'var(--accent)',
  },
  dropdownArrow: {
    fontSize: '10px',
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    marginTop: '4px',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    zIndex: 100,
    display: 'flex',
    flexDirection: 'column',
    minWidth: '80px',
  },
  dropdownItem: {
    padding: '8px 12px',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    fontSize: '13px',
    textAlign: 'left',
  },
  dropdownItemSelected: {
    backgroundColor: 'var(--accent)',
    color: 'white',
  },
  urlInput: {
    flex: 1,
    padding: '10px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    outline: 'none',
  },
  sendButton: {
    padding: '10px 20px',
    backgroundColor: 'var(--accent)',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 500,
  },
  sendButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
};
