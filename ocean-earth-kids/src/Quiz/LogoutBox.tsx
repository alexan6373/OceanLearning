import { useState } from "react";
import { useAuth } from "../components/AuthContext";

export function LogOutBox(setDisplayLogOut) {
  const { logout } = useAuth();
  
  return (
    <div className="logout-box">
      <h1>Would you like to log out?</h1>
      <button className="submit-button" onClick={logout}>
        Yes
      </button>
      <button className="submit-button" onClick={() => setDisplayLogOut.setDisplayLogOut(false)}>
        No
      </button>
    </div>
  );
}
