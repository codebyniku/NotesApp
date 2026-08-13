import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiRotateCcw, FiTrash2, FiTrash } from "react-icons/fi";
import { toast } from "react-toastify";

const Trash = ({ searchQuery = "" }) => {
  const [trash, setTrash] = useState([]);

  const getTrash = async () => {
<<<<<<< HEAD
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await axios.get("https://notesapp-backend-5m9g.onrender.com/api/trash", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.data?.data) {
        setTrash(res.data.data);
=======
    const token  = localStorage.getItem("token")
    const res = await axios.get("https://notesapp-backend-5m9g.onrender.com/api/trash",{
      headers:{
        Authorization:`Beare ${token}`
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
      }
    } catch (error) {
      console.log("Error fetching trash notes:", error);
    }
  };

  useEffect(() => {
    getTrash();
  }, []);

  const handleUpdate = async (id) => {
    const token = localStorage.getItem("token");
    const confirmRestore = window.confirm("Restore this note back to your active notes?");
    if (!confirmRestore) return;

    try {
<<<<<<< HEAD
      await axios.put(
        `https://notesapp-backend-5m9g.onrender.com/api/noteupdate/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
=======
      const res = await axios.put(`https://notesapp-backend-5m9g.onrender.com/api/noteupdate/${id}`,{},{
        headers:{
          Authorization:`Beare ${token}`
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
        }
      );
      toast.success("Note restored successfully!");
      getTrash();
    } catch (error) {
      console.error("Error restoring note:", error);
      toast.error("Failed to restore note.");
    }
  };

  const deletNote = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const confirmDelete = window.confirm("Permanently delete this note? This action cannot be undone.");
      if (!confirmDelete) return;

<<<<<<< HEAD
      await axios.delete(`https://notesapp-backend-5m9g.onrender.com/api/notedelete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success("Note permanently deleted!");
      getTrash();
=======
      const conform = confirm("Note Deleted Yes/No")
      if(!conform){
        return;
      }
        const res = await axios.delete(`https://notesapp-backend-5m9g.onrender.com/api/notedelete/${id}`,{
          headers:{
            Authorization:`Beare ${token}`
          }
        })
        getTrash()
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
    } catch (error) {
      console.log("Error deleting note permanently:", error);
      toast.error("Failed to delete note.");
    }
  };

  const filteredTrash = trash.filter((item) =>
    item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredTrash.length === 0) {
    return (
      <div className="empty-state">
        <FiTrash className="empty-icon" />
        <h3>Trash is Empty</h3>
        <p>Deleted notes will appear here. You can restore them or delete them permanently.</p>
      </div>
    );
  }

  return (
    <div className="allnote-container">
      {filteredTrash.map((item) => {
        const formattedDate = new Date(item.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });

        return (
          <div className="note-card" key={item._id}>
            <div>
              <div className="card-header">
                <span className="card-accent-tag" style={{ backgroundColor: "var(--danger)" }}></span>
              </div>

              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>

            <div className="card-footer">
              <span className="card-time">{formattedDate}</span>
              <div className="card-actions">
                <button
                  type="button"
                  className="action-btn restore"
                  onClick={() => handleUpdate(item._id)}
                  title="Restore note"
                >
                  <FiRotateCcw />
                </button>
                <button
                  type="button"
                  className="action-btn delete"
                  onClick={() => deletNote(item._id)}
                  title="Delete permanently"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Trash;
