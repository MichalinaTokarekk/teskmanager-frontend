import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import TaskList from './pages/TaskList';
import './App.css';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <div className="App">
      {isAuthenticated ? <TaskList /> : <Login onLogin={handleLogin} />}
    </div>
  );
};

export default App;