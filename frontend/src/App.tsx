import { AuthProvider } from './components/AuthProvider';
import { LoginForm } from './components/LoginForm';

function App() {
  return (
    <AuthProvider>
      <LoginForm />
    </AuthProvider >
  );
}

export default App;
