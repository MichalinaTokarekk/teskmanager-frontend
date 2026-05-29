import React, { useState } from 'react';
import api from '../services/api';
import { LoginRequest, RegisterRequest, AuthResponse  } from '../types';


interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        // Logowanie
        const loginData: LoginRequest = { username, password };
        const response = await api.post<AuthResponse>('/auth/login', loginData);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('username', response.data.username);
        onLogin();
      } else {
        // Rejestracja
        const registerData: RegisterRequest = { username, email, password };
        await api.post('/auth/register', registerData);
        alert('Rejestracja udana! Możesz się zalogować.');
        setIsLogin(true);
        setUsername('');
        setEmail('');
        setPassword('');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Coś poszło nie tak');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isLogin ? 'Logowanie' : 'Rejestracja'}</h2>
        
        {error && <div className="error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nazwa użytkownika"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          
          {!isLogin && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          )}
          
          <input
            type="password"
            placeholder="Hasło"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <button type="submit">{isLogin ? 'Zaloguj' : 'Zarejestruj'}</button>
        </form>
        
        <p onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Nie masz konta? Zarejestruj się' : 'Masz już konto? Zaloguj się'}
        </p>
      </div>
    </div>
  );
};

export default Login;