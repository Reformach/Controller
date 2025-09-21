import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import UserManager from './components/UserManager';

function App() {
  return (
    <div className="App">
      <div className="container mt-4">
        <h1 className="text-center mb-4">Система управления пользователями</h1>
        <UserManager />
      </div>
    </div>
  );
}

export default App;
