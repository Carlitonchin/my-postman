import { RequestProvider } from './context/RequestContext';
import { AppLayout } from './components/AppLayout';

function App() {
  return (
    <RequestProvider>
      <AppLayout />
    </RequestProvider>
  );
}

export default App;
