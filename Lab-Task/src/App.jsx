import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function App() {
  const [posts, setPosts] = useState([]);

  // Fetch posts
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err));
  }, []);

  // Edit
  const handleEdit = (id, oldTitle) => {
    const newTitle = prompt('Enter new title:', oldTitle);
    if (!newTitle) return;

    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle }),
    }).then(() => {
      setPosts(posts.map(p => (p.id === id ? { ...p, title: newTitle } : p)));
    });
  };

  // Delete
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(() => {
      setPosts(posts.filter(p => p.id !== id));
    });
  };

  return (
    <div className="container">
      {/* Counter at the top */}
      <div className="counter-bar">
        <h1>📋 Post Dashboard</h1>
        <div className="counter">
          Total Posts: <span>{posts.length}</span>
        </div>
      </div>

      <div className="grid">
        {posts.map(post => (
          <div key={post.id} className="card">
            <h2 className="title">{post.title}</h2>
            <p className="body">{post.body}</p>
            <div className="actions">
              <button className="edit" onClick={() => handleEdit(post.id, post.title)}>
                Edit
              </button>
              <button className="delete" onClick={() => handleDelete(post.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}