import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { LuNotebookPen } from "react-icons/lu";
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      setLoading(true);
      await axios.post("https://notesapp-backend-5m9g.onrender.com/api/auth/register", {
        username,
        email,
        password
      });

<<<<<<< HEAD
      setUserName('');
      setEmail('');
      setPassword('');
=======
        
        try {
              const res = await axios.post("https://notesapp-backend-5m9g.onrender.com/api/auth/register",{
                username,
                email,
                password
            })
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7

      toast.success("Account created successfully! Please sign in. 🎉");
      navigate("/login");
    } catch (error) {
      console.log("Registration error:", error);
      setErrorMsg(error.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='register-container'>
      <div className='register-card'>
        <div className="auth-brand">
          <div className="brand-icon">
            <LuNotebookPen />
          </div>
          <h2>Create Account</h2>
          <p>Get started with KeepNotes for free</p>
        </div>

<<<<<<< HEAD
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

        <div className='register-form'>
          <form onSubmit={onSubmitHandler}>
            <div>
              <h3>Full Name</h3>
              <input
                type="text"
                required
                placeholder='John Doe'
                value={username}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div>
              <h3>Email Address</h3>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder='name@example.com'
              />
            </div>

            <div>
              <h3>Password</h3>
              <input
                type="password"
                required
                placeholder='Create a strong password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type='submit' disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
=======
export default Register
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
