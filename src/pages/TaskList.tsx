import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Task } from '../types';

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newDescription, setNewDescription] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await api.get<Task[]>('/tasks');
      setTasks(response.data);
    } catch (err) {
      console.error('Błąd pobierania zadań:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const response = await api.post<Task>('/tasks', {
        title: newTitle,
        description: newDescription,
      });
      setTasks([...tasks, response.data]);
      setNewTitle('');
      setNewDescription('');
    } catch (err) {
      console.error('Błąd dodawania zadania:', err);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      console.error('Błąd usuwania zadania:', err);
    }
  };

  const toggleComplete = async (task: Task) => {
    try {
      const response = await api.put<Task>(`/tasks/${task.id}`, {
        ...task,
        completed: !task.completed,
      });
      setTasks(tasks.map(t => t.id === task.id ? response.data : t));
    } catch (err) {
      console.error('Błąd aktualizacji zadania:', err);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.reload();
  };

  const username = localStorage.getItem('username');

  return (
    <div className="task-container">
      <div className="task-header">
        <h1>Moje Zadania</h1>
        <div>
          <span>Witaj, {username}! </span>
          <button onClick={logout} className="logout-btn">Wyloguj</button>
        </div>
      </div>

      <form onSubmit={addTask} className="add-task-form">
        <input
          type="text"
          placeholder="Tytuł zadania"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Opis (opcjonalny)"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
        <button type="submit">Dodaj zadanie</button>
      </form>

      {loading ? (
        <p>Ładowanie...</p>
      ) : tasks.length === 0 ? (
        <p>Brak zadań. Dodaj pierwsze!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task)}
                />
                <div>
                  <strong>{task.title}</strong>
                  {task.description && <p>{task.description}</p>}
                </div>
              </div>
              <button onClick={() => deleteTask(task.id)} className="delete-btn">
                Usuń
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;