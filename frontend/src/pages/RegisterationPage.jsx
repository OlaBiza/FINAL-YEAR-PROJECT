import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/RegisterationStyles.css';
import VoiceRecorder from '../components/VoiceRecorder';

/**
 * Registration page component.
 * @returns {JSX.Element} The RegistrationPage component.
 */
const RegistrationPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegistration = (voiceData) => {
    // This is where you would handle the registration logic.
    // Send the username, email, password, and voiceData to your backend API.
    const registrationData = {
      username,
      email,
      password,
      voice_data: voiceData,
    };
    console.log("Attempting to register with data:", registrationData);
    alert("Voice and user data captured! Now, send this to the backend for registration.");
    // Example fetch call:
    // fetch('https://voice-fingerprint-system.onrender.com/api/register/', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(registrationData),
    // });
  };

  return (
    <div className="registration-container">
      <div className="registration-box">
        <h2 className="registration-title">Create an Account</h2>
        <form>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <p className="voice-prompt">Record your voice to create your voiceprint:</p>
          <VoiceRecorder onRecordComplete={handleRegistration} buttonText="Register" />
        </form>
        <p className="registration-link-text">
          Already have an account? <Link to="/login" className="link-style">Log in here</Link>
        </p>
      </div>
    </div>
  );
};

export default RegistrationPage;
