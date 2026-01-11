import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../../config/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

function Navbar() {
  const navigate = useNavigate();
  const [log, setLog] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLog(true);
        console.log("User Logged In:", user.email);
      } else {
        setLog(false);
        console.log("User Logged Out");
      }
    });

    // Cleanup listener
    return () => unsubscribe();
  }, []);

  // ✅ Option 2 logout function
  function logout() {
    signOut(auth)
      .then(() => {
        console.log("Logged out successfully");
      })
      .catch((error) => {
        console.error("Logout error:", error);
      });
  }

  return (
    <div className="py-5 flex justify-between items-center">
      <h2 className="text-2xl font-bold">Portfolio</h2>

      <div className="flex items-center">
        <Link className="list-none px-5" to="/home">Home</Link>
        <Link className="list-none px-5" to="/blogs">Blogs</Link>
        <Link className="list-none px-5">About</Link>

        {log ? (
          <button
            className="button-style hidden md:block"
            onClick={logout}
          >
            Logout
          </button>
        ) : (
          <button
            className="button-style hidden md:block"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;
