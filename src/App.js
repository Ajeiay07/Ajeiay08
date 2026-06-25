import React from 'react';
import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [string, setString] = useState('');
  const [todo, setTodo] = useState([]);

  const addTodo = () => {
    if (string.trim() === '') return;

    setTodo([...todo, string]);
    setString('');
  };

  return (
    <div className="container">
      <h1>TODO LIST</h1>

      <input
        type="text"
        value={string}
        placeholder="Enter a task"
        onChange={(e) => setString(e.target.value)}
      />

      <button onClick={addTodo}>Submit</button>

      <h3>My List</h3>

      {todo.map((value, index) => (
        <p key={index}>
          {index + 1}. {value}
        </p>
      ))}
    </div>
  );
}
