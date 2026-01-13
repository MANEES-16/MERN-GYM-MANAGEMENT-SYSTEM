import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" value={form.email} placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} required />
        <input name="password" type="password" value={form.password} placeholder="Password" onChange={e => setForm({...form, password:e.target.value})} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
