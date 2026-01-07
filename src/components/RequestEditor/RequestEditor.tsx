import { useRequestContext } from '../../context/RequestContext';
import { UrlBar } from './UrlBar';
import { AuthSection } from './AuthSection';
import { HeadersEditor } from './HeadersEditor';
import { QueryParamsEditor } from './QueryParamsEditor';
import { BodyEditor } from './BodyEditor';

interface RequestEditorProps {
  requestId: string;
}

export function RequestEditor({ requestId }: RequestEditorProps) {
  const { state } = useRequestContext();
  const request = state.requests.find(req => req.id === requestId);

  if (!request) {
    return <div style={styles.empty}>Request not found</div>;
  }

  return (
    <div style={styles.container}>
      <UrlBar request={request} />
      <div style={styles.sections}>
        <AuthSection request={request} />
        <QueryParamsEditor request={request} />
        <HeadersEditor request={request} />
        <BodyEditor request={request} />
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
  sections: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  empty: {
    padding: '20px',
    textAlign: 'center',
    color: 'var(--text-secondary)',
  },
};
