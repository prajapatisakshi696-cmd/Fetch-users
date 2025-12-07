import React, { useEffect, useState } from 'react';
import { User } from './types/User';
import UserCard from './components/UserCard';
import Loading from './components/Loading';
import './App.css';



const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

return (
  <div className="app-container">
    <h1>User List</h1>
    <input
      type="text"
      className="search-input"
      placeholder="Search by name"
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
    {loading && <Loading />}
    {error && <p>Error: {error}</p>}
    {filteredUsers.map(user => (
      <UserCard key={user.id} user={user} />
    ))}
  </div>
);
};

export default App;