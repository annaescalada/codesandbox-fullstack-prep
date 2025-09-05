import { AuthProvider } from './components/AuthProvider';
import { LoginForm } from './components/LoginForm';
import { useAuth } from './hooks/useAuth';

function AppContent() {
  const { isAuthenticated, user, logout } = useAuth();

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-secondary-50 py-12 px-4">
        <div className="max-w-md mx-auto">
          <div className="card">
            <div className="card-body text-center">
              <h1 className="text-2xl font-bold text-secondary-900 mb-4">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-secondary-600 mb-6">
                You're successfully logged in.
              </p>
              <button 
                onClick={logout}
                className="btn-error"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50 flex items-center justify-center py-12 px-4">
      <LoginForm />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
