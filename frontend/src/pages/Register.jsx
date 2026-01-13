import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} placeholder="Name" onChange={e => setForm({...form, name:e.target.value})} required />
        <input name="email" type="email" value={form.email} placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} required />
        <input name="password" type="password" value={form.password} placeholder="Password" onChange={e => setForm({...form, password:e.target.value})} required minLength={6} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
