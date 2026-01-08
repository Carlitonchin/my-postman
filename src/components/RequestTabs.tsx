import { useRequestContext } from '../context/RequestContext';

export function RequestTabs() {
  const { state, actions } = useRequestContext();

  return (
    <div style={styles.container}>
      <div style={styles.tabs}>
        {state.requests.map(request => (
          <div
            key={request.id}
            onClick={() => actions.setActiveRequest(request.id)}
            style={{
              ...styles.tab,
              ...(state.activeRequestId === request.id ? styles.tabActive : {}),
            }}
          >
            <span style={styles.tabName}>{request.name}</span>
            {state.requests.length > 1 && (
              <button
                onClick={e => {
                  e.stopPropagation();
                  actions.deleteRequest(request.id);
                }}
                style={styles.closeButton}
                title="Close tab"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      <button onClick={actions.addRequest} style={styles.addButton} title="New Request">
        + New Request
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 12px',
    backgroundColor: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
    overflowX: 'auto',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
    flex: 1,
    overflowX: 'auto',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
    whiteSpace: 'nowrap',
    userSelect: 'none',
  },
  tabActive: {
    backgroundColor: 'var(--accent)',
    borderColor: 'var(--accent)',
    color: 'white',
  },
  tabName: {
    maxWidth: '150px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  closeButton: {
    background: 'transparent',
    border: 'none',
    color: 'inherit',
    cursor: 'pointer',
    fontSize: '16px',
    lineHeight: 1,
    padding: '0 4px',
    opacity: 0.7,
  },
  addButton: {
    padding: '8px 12px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    color: 'var(--accent)',
    cursor: 'pointer',
    fontSize: '13px',
    whiteSpace: 'nowrap',
  },
};
