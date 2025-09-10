import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, firestore } from "../server/firebaseConfig"; // ✅ only auth & db

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 1️⃣ Sign in with email/password
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 2️⃣ Get user profile from Firestore
      const docRef = doc(firestore, "SMART-METER", user.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        throw new Error("User profile not found in Firestore.");
      }

      // 3️⃣ Check Serial Number
      const storedSerial = docSnap.data().serialNumber;
      if (storedSerial !== serialNumber) {
        await signOut(auth);
        throw new Error("Invalid Serial Number.");
      }

      // ✅ Login success
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Serial Number"
        value={serialNumber}
        onChange={(e) => setSerialNumber(e.target.value)}
        required
      />

      <button type="submit">Login</button>

      <div style={{ marginTop: "12px" }}>
        <Link to="/forgot-password" style={{ marginRight: "8px" }}>
          Forgot Password?
        </Link>
        <span> | </span>
        <Link to="/signup" style={{ marginLeft: "8px" }}>
          Sign Up
        </Link>
      </div>
    </form>
  );
}

export default LoginForm;
