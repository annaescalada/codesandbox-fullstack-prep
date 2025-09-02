import { AuthProvider } from './components/AuthProvider';
import './App.css';
import { useAuth } from './hooks/useAuth';

// Main app content (will use the auth context)
function AppContent() {
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary-50">
        <div className="flex items-center space-x-3">
          <div className="loading-spinner"></div>
          <div className="text-lg text-secondary-600 animate-fade-in">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="card animate-slide-up">
          <div className="card-body">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-3xl font-heading font-bold text-secondary-900 mb-2">
                AuthApp
              </h1>
              <p className="text-secondary-600">Secure authentication system</p>
            </div>

            {isAuthenticated ? (
              <div className="space-y-6">
                <div className="text-center p-6 bg-success-50 rounded-xl border border-success-200">
                  <div className="w-12 h-12 bg-success-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-success-800 mb-2">
                    Welcome back, {user?.name}!
                  </h2>
                  <p className="text-success-700 text-sm">You're successfully authenticated</p>
                </div>

                <div className="space-y-4 p-4 bg-secondary-50 rounded-xl">
                  <div className="flex justify-between">
                    <span className="font-medium text-secondary-700">Email:</span>
                    <span className="text-secondary-900">{user?.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-secondary-700">Role:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${user?.role === 'admin'
                        ? 'bg-primary-100 text-primary-800'
                        : 'bg-secondary-200 text-secondary-800'
                      }`}>
                      {user?.role}
                    </span>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="btn-error w-full btn-lg"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center p-4 bg-primary-50 rounded-xl border border-primary-200">
                  <h2 className="text-lg font-semibold text-primary-800 mb-2">
                    Ready to get started?
                  </h2>
                  <p className="text-primary-700 text-sm">Sign in to access your account</p>
                </div>

                <button
                  onClick={() => login('test@example.com', 'password123')}
                  className="btn-primary w-full btn-lg"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Test Login
                </button>

                <div className="text-center">
                  <p className="text-xs text-secondary-500">
                    Demo credentials: test@example.com / password123
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App component with AuthProvider wrapper
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
