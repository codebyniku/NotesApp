import React, { useEffect, useState } from "react";
import { GrNotes } from "react-icons/gr";
import { CiStar } from "react-icons/ci";
import { MdOutlineDelete } from "react-icons/md";
import axios from "axios";

const HeroLeft = ({ activeTab, setActiveTab }) => {
  const [total, setTotal] = useState(0);
  const [trash, setTrash] = useState(0);

  const countTotal = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await axios.get("https://notesapp-backend-5m9g.onrender.com/api/notecount", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTotal(res.data?.totalNote || 0);
    } catch (error) {
      console.log("Error counting total notes:", error);
    }
  };

  const trashCount = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await axios.get("https://notesapp-backend-5m9g.onrender.com/api/trashcount", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTrash(res.data?.totalNote || 0);
    } catch (error) {
      console.log("Error counting trash notes:", error);
    }
  };

  useEffect(() => {
    countTotal();
    trashCount();
  }, [activeTab]);


  return (
    <div className="heroleft">
      <div className="sidebar-heading">Navigation</div>

      <button
        type="button"
        className={activeTab === "Home" ? "active" : ""}
        onClick={() => setActiveTab("Home")}
      >
        <div className="icon">
          <GrNotes /> All Notes
        </div>
        <span className="badge-pill">{total}</span>
      </button>

      <button
        type="button"
        className={activeTab === "Notes" ? "active" : ""}
        onClick={() => setActiveTab("Notes")}
      >
        <div className="icon">
          <CiStar /> Favorites
        </div>
        <span className="badge-pill">0</span>
      </button>

      <button
        type="button"
        className={activeTab === "Settings" ? "active" : ""}
        onClick={() => setActiveTab("Settings")}
      >
        <div className="icon">
          <MdOutlineDelete /> Trash
        </div>
        <span className="badge-pill">{trash}</span>
      </button>
    </div>
  );
};

export default HeroLeft;
