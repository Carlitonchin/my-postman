import { useState } from 'react';
import { useRequestContext } from '../../context/RequestContext';
import type { StoredRequest, HTTPMethod } from '../../types/request.types';

const HTTP_METHODS: HTTPMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

const METHOD_COLORS: Record<HTTPMethod, { bg: string; text: string; border: string }> = {
  GET: { bg: 'rgba(57, 255, 20, 0.15)', text: '#39ff14', border: 'rgba(57, 255, 20, 0.3)' },
  POST: { bg: 'rgba(0, 240, 255, 0.15)', text: '#00f0ff', border: 'rgba(0, 240, 255, 0.3)' },
  PUT: { bg: 'rgba(255, 217, 61, 0.15)', text: '#ffd93d', border: 'rgba(255, 217, 61, 0.3)' },
  PATCH: { bg: 'rgba(162, 155, 254, 0.15)', text: '#a29bfe', border: 'rgba(162, 155, 254, 0.3)' },
  DELETE: { bg: 'rgba(255, 71, 87, 0.15)', text: '#ff4757', border: 'rgba(255, 71, 87, 0.3)' },
  HEAD: { bg: 'rgba(112, 161, 255, 0.15)', text: '#70a1ff', border: 'rgba(112, 161, 255, 0.3)' },
  OPTIONS: { bg: 'rgba(160, 168, 192, 0.15)', text: '#a0a8c0', border: 'rgba(160, 168, 192, 0.3)' },
};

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

  const methodStyle = METHOD_COLORS[request.method];
  const canSend = request.url && !state.isSending;

  return (
    <div style={styles.container}>
      <div style={styles.bar}>
        {/* Method Selector */}
        <div style={styles.methodSelector}>
          <button
            onClick={() => setShowMethodDropdown(!showMethodDropdown)}
            style={{
              ...styles.methodButton,
              backgroundColor: methodStyle.bg,
              color: methodStyle.text,
              borderColor: showMethodDropdown ? methodStyle.border : methodStyle.border,
              boxShadow: showMethodDropdown ? `0 0 16px ${methodStyle.text}20` : undefined,
            }}
          >
            <span style={styles.methodText}>{request.method}</span>
            <span style={{
              ...styles.dropdownArrow,
              transform: showMethodDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
            }}>▼</span>
          </button>

          {showMethodDropdown && (
            <div style={styles.dropdown} className="entrance">
              {HTTP_METHODS.map(method => {
                const colors = METHOD_COLORS[method];
                const isSelected = method === request.method;
                return (
                  <button
                    key={method}
                    onClick={() => {
                      actions.updateRequest(request.id, { method });
                      setShowMethodDropdown(false);
                    }}
                    style={{
                      ...styles.dropdownItem,
                      backgroundColor: isSelected ? colors.bg : 'transparent',
                      color: isSelected ? colors.text : 'var(--text-secondary)',
                      borderLeft: isSelected ? `2px solid ${colors.text}` : '2px solid transparent',
                    }}
                  >
                    {method}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* URL Input */}
        <div style={styles.inputWrapper}>
          <input
            type="text"
            value={request.url}
            onChange={e => actions.updateRequest(request.id, { url: e.target.value })}
            onKeyDown={handleKeyDown}
            placeholder="https://api.example.com/users"
            style={styles.urlInput}
          />
          {!request.url && (
            <div style={styles.inputHint}>
              Press <kbd style={styles.kbd}>Ctrl</kbd> + <kbd style={styles.kbd}>Enter</kbd> to send
            </div>
          )}
        </div>

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!canSend}
          style={{
            ...styles.sendButton,
            opacity: canSend ? 1 : 0.5,
            cursor: canSend ? 'pointer' : 'not-allowed',
          }}
          className={canSend ? 'btn-primary' : ''}
        >
          {state.isSending ? (
            <span style={styles.spinner} />
          ) : (
            <>
              <span style={styles.sendIcon}>⚡</span>
              <span>SEND</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '16px',
    borderBottom: '1px solid var(--border-subtle)',
  },
  bar: {
    display: 'flex',
    gap: '10px',
    alignItems: 'stretch',
  },
  methodSelector: {
    position: 'relative',
  },
  methodButton: {
    padding: '12px 16px',
    border: '1px solid',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    minWidth: '90px',
    justifyContent: 'center',
    transition: 'all 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.05em',
  },
  methodText: {
    fontSize: '13px',
  },
  dropdownArrow: {
    fontSize: '10px',
    transition: 'transform 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 6px)',
    left: 0,
    backgroundColor: 'var(--glass-bg)',
    backdropFilter: 'blur(20px) saturate(180%)',
    border: '1px solid var(--glass-border)',
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
    zIndex: 100,
    display: 'flex',
    flexDirection: 'column',
    minWidth: '100px',
    overflow: 'hidden',
    animation: 'fadeSlideUp 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
  },
  dropdownItem: {
    padding: '10px 16px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '13px',
    textAlign: 'left',
    transition: 'all 0.15s ease',
    fontFamily: 'var(--font-display)',
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
  inputWrapper: {
    position: 'relative',
    flex: 1,
  },
  urlInput: {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: 'var(--bg-deep)',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.01em',
    transition: 'all 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
  },
  inputHint: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '11px',
    color: 'var(--text-dim)',
    pointerEvents: 'none',
    fontFamily: 'var(--font-body)',
  },
  kbd: {
    display: 'inline-block',
    padding: '2px 6px',
    fontSize: '10px',
    fontFamily: 'var(--font-display)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-default)',
    borderRadius: 'var(--radius-sm)',
    margin: '0 2px',
  },
  sendButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    background: 'linear-gradient(135deg, var(--coral-primary), #ff8561)',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    color: 'white',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 600,
    fontFamily: 'var(--font-display)',
    letterSpacing: '0.1em',
    transition: 'all 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
    minWidth: '110px',
    justifyContent: 'center',
  },
  sendIcon: {
    fontSize: '14px',
  },
  spinner: {
    display: 'inline-block',
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTopColor: 'white',
    borderRadius: '50%',
    animation: 'spin 0.6s linear infinite',
  },
};
