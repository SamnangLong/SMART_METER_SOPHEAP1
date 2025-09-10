import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../server/firebaseConfig";
import { onAuthStateChanged, signOut } from "firebase/auth";

function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="brand">
        <div className="brand-logo">KT</div>
        <div className="system-title">Smart Metering System</div>
      </div>

      <div className="header-right">
        <span className="pill">{user?.email || "Guest"}</span>
        {user && (
          <div className="user-menu" ref={dropdownRef}>
            <div className="user-avatar" onClick={() => setOpen((v) => !v)}>
              {(user?.email || "U").slice(0, 1).toUpperCase()}
            </div>
          </div>
        )}

        <span>
          <button onClick={() => alert("⚙️ Settings coming soon")}>
            ⚙️Settings
          </button>
          <button onClick={handleLogout}>🚪 Logout</button>
        </span>
      </div>
    </header>
  );
}

export default Header;
