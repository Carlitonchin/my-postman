import { useRequestContext } from '../context/RequestContext';

export function RequestTabs() {
  const { state, actions } = useRequestContext();

  return (
    <div style={styles.container}>
      <div style={styles.tabs}>
        {state.requests.map((request, index) => {
          const isActive = state.activeRequestId === request.id;
          return (
            <div
              key={request.id}
              onClick={() => actions.setActiveRequest(request.id)}
              className="entrance entrance-stagger-1"
              style={{
                ...styles.tab,
                ...(isActive ? styles.tabActive : styles.tabInactive),
              }}
            >
              {/* Tab Indicator */}
              {isActive && <div style={styles.tabIndicator} />}

              {/* Tab Icon */}
              <span style={styles.tabIcon}>
                {isActive ? '⚡' : '○'}
              </span>

              {/* Tab Name */}
              <span style={styles.tabName}>{request.name}</span>

              {/* Close Button */}
              {state.requests.length > 1 && (
                <button
                  onClick={e => {
                    e.stopPropagation();
                    actions.deleteRequest(request.id);
                  }}
                  style={styles.closeButton}
                  className="btn-icon"
                  title="Close tab"
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Button */}
      <button
        onClick={actions.addRequest}
        style={styles.addButton}
        className="entrance entrance-stagger-2"
        title="New Request"
      >
        <span style={styles.addIcon}>+</span>
        <span style={styles.addText}>New</span>
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    background: 'var(--bg-deep)',
    borderBottom: '1px solid var(--border-subtle)',
    overflowX: 'auto',
  },
  tabs: {
    display: 'flex',
    gap: '6px',
    flex: 1,
    overflowX: 'auto',
  },
  tab: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 14px',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    userSelect: 'none',
    transition: 'all 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
    border: '1px solid transparent',
  },
  tabInactive: {
    background: 'var(--bg-card)',
    color: 'var(--text-secondary)',
    borderColor: 'var(--border-default)',
  },
  tabActive: {
    background: 'linear-gradient(135deg, var(--cyan-dim) 0%, transparent 100%)',
    color: 'var(--cyan-primary)',
    borderColor: 'var(--cyan-primary)',
    boxShadow: '0 0 16px var(--cyan-dim), inset 0 1px 0 rgba(0, 240, 255, 0.1)',
  },
  tabIndicator: {
    position: 'absolute',
    top: '-1px',
    left: '16px',
    right: '16px',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, var(--cyan-primary), transparent)',
    borderRadius: '1px',
  },
  tabIcon: {
    fontSize: '12px',
    opacity: 0.8,
    fontFamily: 'var(--font-display)',
  },
  tabName: {
    maxWidth: '140px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    fontFamily: 'var(--font-display)',
    fontSize: '12px',
    letterSpacing: '0.02em',
  },
  closeButton: {
    background: 'transparent',
    border: 'none',
    color: 'inherit',
    cursor: 'pointer',
    fontSize: '18px',
    lineHeight: 1,
    padding: '0',
    width: '20px',
    height: '20px',
    opacity: 0.6,
    transition: 'all 0.15s ease',
    borderRadius: 'var(--radius-sm)',
  },
  addButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 16px',
    background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-elevated) 100%)',
    border: '1px solid var(--border-highlight)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--cyan-primary)',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    transition: 'all 0.2s cubic-bezier(0.215, 0.61, 0.355, 1)',
    fontFamily: 'var(--font-display)',
  },
  addIcon: {
    fontSize: '16px',
    fontWeight: 300,
  },
  addText: {
    fontSize: '12px',
    letterSpacing: '0.05em',
  },
};
