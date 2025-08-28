import { useState } from "react";
import './App.css';
import LoginPage from './pages/LoginPage/LoginPage';
import RegisterForm from './pages/RegisterForm/RegisterForm';

function App() {
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <div className="App">
      {isRegistering ? (
        <RegisterForm onBackToLogin={() => setIsRegistering(false)} />
      ) : (
        <LoginPage onRegisterClick={() => setIsRegistering(true)} />
      )}
    </div>
  );
}

export default App;

