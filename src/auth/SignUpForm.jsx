import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db, firestore } from "../server/firebaseConfig";

function SignForm() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 🔹 Get the Serial_Number document
      const serialRef = doc(firestore, "SMART-METER", "Serial_Number");
      const snap = await getDoc(serialRef);

      if (!snap.exists()) {
        setError("❌ Invalid Serial Number");
        return;
      }

      const serials = snap.data().serial_number || {};
      console.log("Serial Number Document:", serials);

      if (!serials.hasOwnProperty(serialNumber)) {
        setError("❌ Invalid Serial Number");
        return;
      }

      // ✅ Success
      console.log("✅ Valid Serial:", serialNumber);

      // 🔹 Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 🔹 Save user profile in Firestore
      await setDoc(doc(firestore, "SMART-METER", user.uid), {
        email,
        username,
        serialNumber,
        password, // Note: Storing passwords in plaintext is not secure; consider using Firebase Auth's built-in methods
        createdAt: new Date(),
      });

      console.log("✅ User profile created:", user.uid);
      alert("✅ Sign Up Successful!");

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSignUp}>
      <h2>Sign Up</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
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
      <button type="submit">Sign Up</button>
      <p>
        Have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}

export default SignForm;
