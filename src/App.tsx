import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';
import { User } from "./models/User"; // <- put the model in a models/User.ts file
import axios from "axios";
 
 const App = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => {
  //       if (!res.ok) throw new Error("Failed to fetch users");
  //       return res.json();
  //     })
  //     .then((data: User[]) => {
  //       setUsers(data);
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       setError(err.message);
  //       setLoading(false);
  //     });
  // }, []);

  useEffect(() => {
  axios
    .get<User[]>("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
      setUsers(res.data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
}, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

   return (
    <div className="container">
      <h1>User List</h1>
      <div className="grid">
        {users.map((user) => (
          <div key={user.id} className="card">
            <img
              src={`https://i.pravatar.cc/350?img=${user.id}`}
              alt={`${user.username} ${user.id}`}
              className="avatar"
            />
            <h3>
              {user.name} <span className="username">({user.username})</span>
            </h3>
            <p>📧 {user.email}</p>
            <p>📞 {user.phone}</p>
            <p>🌐 {user.website}</p>
            <p>
              🏠 {user.address.street}, {user.address.city} -{" "}
              {user.address.zipcode}
            </p>
            <p className="company">🏢 {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};


export default App;