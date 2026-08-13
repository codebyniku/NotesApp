import React, { useEffect, useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";
import { FiTrash2, FiFileText } from "react-icons/fi";
import axios from "axios";
import { toast } from "react-toastify";

const AllNote = ({ searchQuery = "", favoritesOnly = false }) => {
  const [notes, setNotes] = useState([]);
  const [starredMap, setStarredMap] = useState({});

  const getData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

<<<<<<< HEAD
      const res = await axios.get(
        "https://notesapp-backend-5m9g.onrender.com/api/note",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
=======
    const res = await axios.get("https://notesapp-backend-5m9g.onrender.com/api/note", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7

      if (res.data?.data) {
        setNotes(res.data.data);
      }
    } catch (error) {
      console.log("Error fetching notes:", error);
      toast.error("Failed to load notes");
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const deleteNote = async (id) => {
    try {
<<<<<<< HEAD
      const token = localStorage.getItem("token");
      await axios.put(
        `https://notesapp-backend-5m9g.onrender.com/api/note/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      toast.success("Note moved to trash!");
=======
      const token = localStorage.getItem("token")

      await axios.put(`https://notesapp-backend-5m9g.onrender.com/api/note/${id}`,{},{
        headers:{
          Authorization : `Beare ${token}`
        }
      });
>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
      getData();
    } catch (error) {
      console.log("Error moving note to trash:", error);
      toast.error("Failed to move note to trash");
    }
  };

  const toggleStar = (id) => {
    setStarredMap((prev) => {
      const isCurrentlyStarred = prev[id];
      if (!isCurrentlyStarred) {
        toast.success("Added to favorites ⭐");
      } else {
        toast.info("Removed from favorites");
      }
      return {
        ...prev,
        [id]: !prev[id],
      };
    });
  };

  const filteredNotes = notes.filter((item) => {
    const matchesSearch =
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase());

    if (favoritesOnly) {
      return matchesSearch && starredMap[item._id];
    }
    return matchesSearch;
  });

  if (filteredNotes.length === 0) {
    return (
      <div className="empty-state">
        <FiFileText className="empty-icon" />
        <h3>
          {favoritesOnly
            ? "No Favorite Notes"
            : searchQuery
              ? "No matching notes found"
              : "No Notes Yet"}
        </h3>
        <p>
          {favoritesOnly
            ? "Click the star icon on any note to add it to your favorites."
            : searchQuery
              ? `No notes match "${searchQuery}". Try a different keyword.`
              : "Click '+ Add Note' above to create your first note!"}
        </p>
      </div>
    );
  }

  return (
    <div className="allnote-container">
      {filteredNotes.map((item) => {
        const isStarred = starredMap[item._id];
        const formattedDate = new Date(item.createdAt).toLocaleDateString(
          "en-US",
          {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          },
        );

        return (
          <div className="note-card" key={item._id}>
            <div>
              <div className="card-header">
                <span className="card-accent-tag"></span>
                <button
                  type="button"
                  className="action-btn favorite"
                  onClick={() => toggleStar(item._id)}
                  title={
                    isStarred ? "Remove from favorites" : "Add to favorites"
                  }
                  aria-label={
                    isStarred ? "Remove from favorites" : "Add to favorites"
                  }
                >
                  {isStarred ? (
                    <FaStar className="star-icon starred" />
                  ) : (
                    <FaRegStar className="star-icon" />
                  )}
                </button>
              </div>

              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>

            <div className="card-footer">
              <span className="card-time">{formattedDate}</span>
              <div className="card-actions">
                <button
                  type="button"
                  className="action-btn delete"
                  onClick={() => deleteNote(item._id)}
                  title="Move to Trash"
                  aria-label="Move to Trash"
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

<<<<<<< HEAD
=======



>>>>>>> c6be2d80a3b73abce2c83da7c9f91d0d060fc9e7
export default AllNote;
