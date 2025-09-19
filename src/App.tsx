/**
 * Main Application Component
 * Wraps the entire application with error boundary and provides the user dashboard
 */

import { ErrorBoundary } from './components/ErrorBoundary';
import { UserDashboard } from './components/UserDashboard';

function App() {
  return (
    <ErrorBoundary>
      <UserDashboard />
    </ErrorBoundary>
  );
}

export default App;