import React from 'react';
import { LuNotebookPen } from "react-icons/lu";

const NavBarLeft = () => {
  return (
    <div className="leftNav">
      <div className="logo-badge">
        <LuNotebookPen />
      </div>
      <h1>Keep<span>Notes</span></h1>
    </div>
  );
};

export default NavBarLeft;