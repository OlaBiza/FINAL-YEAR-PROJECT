import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/LoginStyles.css';
import VoiceRecorder from '../components/VoiceRecorder';

/**
 * Login page component.
 * @returns {JSX.Element} The LoginPage component.
 */
const LoginPage = () => {
  const handleLogin = (voiceData) => {
    // This is where you would handle the login logic.
    // Send the voiceData to your backend API for authentication.
    console.log("Attempting to log in with voice data:", voiceData);
    alert("Voice data captured! Now, send this to the backend for authentication.");
    // Example fetch call:
    // fetch('https://voice-fingerprint-system.onrender.com/api/login/', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ voice_data: voiceData }),
    // });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Log In with Your Voice</h2>
        <VoiceRecorder onRecordComplete={handleLogin} buttonText="Log In" />
        <p className="login-link-text">
          Don't have an account? <Link to="/register" className="link-style">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
