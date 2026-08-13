import React, { useEffect, useState } from 'react';
import AddNote from '../addNote/AddNote';
import axios from 'axios';
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Profil = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getme();
  }, []);

  const getme = async () => {
    try {
<<<<<<< HEAD
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await axios.get("https://notesapp-backend-5m9g.onrender.com/api/auth/get-me", {
        headers: {
          Authorization: `Bearer ${token}`
=======
      const token = localStorage.getItem("token")
      const res = await axios.get("https://notesapp-backend-5m9g.onrender.com/api/auth/get-me",{
        headers:{
            Authorization:`Bearer ${token}`
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
        }
      });
      if (res.data?.data) {
        setUser(res.data.data);
      }
    } catch (error) {
      console.log("Error fetching user profile:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.info("Logged out successfully");
    navigate("/login");
  };

  const initial = user?.username ? user.username.charAt(0).toUpperCase() : "U";

  return (
    <div className='profil'>
      <AddNote />
      <div className='profile-card'>
        <div className='avatar-badge'>{initial}</div>
        <div className='profile-name'>
          <span className='welcome-text'>Welcome back,</span>
          <span className='user-text'>{user?.username || "Guest"}</span>
        </div>
        {user && (
          <button
            type="button"
            onClick={handleLogout}
            className="logout-btn"
            title="Log out"
          >
            <FiLogOut />
          </button>
        )}
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default Profil;
=======
export default Profil
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
