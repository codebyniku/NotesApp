import React from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";

const AddNote = () => {
  const navigate = useNavigate();

  const handleAddNote = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first to create a note!");
      navigate("/login");
      return;
    }
    navigate("/addnote");
  };

  return (
    <button
      onClick={handleAddNote}
      className="add-note-button"
    >
      <FiPlus size={18} /> <span className="add-note-text">Add Note</span>
    </button>
  );
};

export default AddNote;