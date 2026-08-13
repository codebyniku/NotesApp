import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LuNotebookPen } from "react-icons/lu";
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

<<<<<<< HEAD
    try {
      setLoading(true);
      const res = await axios.post("https://notesapp-backend-5m9g.onrender.com/api/auth/login", {
        email,
        password
      });
=======
        e.preventDefault();

        try {
           const res =  await axios.post("https://notesapp-backend-5m9g.onrender.com/api/auth/login",{
                email,
                password
            })
            console.log(res.data.token)
            localStorage.setItem("token", res.data.token);
            alert(res.data.message)

                navigate("/")


        } catch (error) {
            console.log(error);  
        }
    
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        toast.success("Logged in successfully! 👋");
        navigate("/");
      }
    } catch (error) {
      console.log("Login error:", error);
      setErrorMsg(error.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="auth-brand">
          <div className="brand-icon">
            <LuNotebookPen />
          </div>
          <h2>Welcome Back</h2>
          <p>Sign in to access your notes</p>
        </div>

        {errorMsg && (
          <div style={{
            backgroundColor: 'var(--danger-light)',
            color: 'var(--danger)',
            padding: '0.65rem 0.85rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.85rem',
            marginBottom: '1rem',
            fontWeight: 500
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={onSubmit} className="login-form">
          <div>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              placeholder="name@example.com"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              placeholder="Enter your password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="auth-footer">
            Don't have an account? <Link to="/register">Create Account</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default Login;
=======
export default Login
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
