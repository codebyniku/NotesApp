import React from "react";
import AllNote from "../NoteCard/AllNote";
import Trash from "../NoteCard/Trash";

const HeroRight = ({ activeTab, searchQuery = "" }) => {
  return (
    <div className="heroright">
      {activeTab === "Home" && (
        <>
          <div className="section-header">
            <h2 className="section-title">All Notes</h2>
          </div>
          <AllNote searchQuery={searchQuery} />
        </>
      )}

      {activeTab === "Notes" && (
        <>
          <div className="section-header">
            <h2 className="section-title">Favorite Notes</h2>
          </div>
          <AllNote searchQuery={searchQuery} favoritesOnly={true} />
        </>
      )}

      {activeTab === "Settings" && (
        <>
          <div className="section-header">
            <h2 className="section-title">Trash Bin</h2>
          </div>
          <Trash searchQuery={searchQuery} />
        </>
      )}
    </div>
  );
};

export default HeroRight;