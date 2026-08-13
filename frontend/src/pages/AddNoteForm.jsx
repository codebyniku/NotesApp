import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';

const AddNoteForm = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

<<<<<<< HEAD
    const token = localStorage.getItem("token");
    if (!token) {
      toast.warning("You must be logged in to create a note!");
      navigate('/login');
      return;
=======

    try {
      const token = localStorage.getItem("token")
      const conform = confirm("Note Create Yes/No")
      if(!conform){
        return navigate('/');;
      }
      await axios.post("https://notesapp-backend-5m9g.onrender.com/api/note",{
      title,
      description
      },{
        headers:{
          Authorization:`Beare ${token}`
        }
      })
    } catch (error) {
      console.log(error);
      
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
    }

    if (!title.trim() || !description.trim()) {
      toast.warning("Please fill in both title and content.");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        "https://notesapp-backend-5m9g.onrender.com/api/note",
        {
          title,
          description
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      toast.success("Note created successfully! 📝");
      navigate('/');
    } catch (error) {
      console.log("Error creating note:", error);
      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        localStorage.removeItem("token");
        toast.error("Session expired or invalid login. Please login again.");
        navigate('/login');
      } else {
        toast.error("Failed to create note. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-note-form">
      <div className="add-note-form-container">
        <div className="form-header-row">
          <h1>Create New Note</h1>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="back-btn"
          >
            <FiArrowLeft /> Back
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              name="title"
              placeholder="Enter note title..."
              required
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              name="content"
              placeholder="Write your note description here..."
              required
            ></textarea>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Saving Note..." : "Save Note"}
          </button>
        </form>
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default AddNoteForm;
=======
export default AddNoteForm
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
