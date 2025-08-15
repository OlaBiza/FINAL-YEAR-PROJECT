import React, { useState, useRef } from 'react';
import '../styles/VoiceRecorderStyles.css';

/**
 * Voice Recorder component. Handles recording audio and passing it to the parent component.
 * @param {Object} props - Component props.
 * @param {function} props.onRecordComplete - Function to call when recording is complete.
 * @param {string} props.buttonText - Text to display on the button.
 * @returns {JSX.Element} The VoiceRecorder component.
 */
const VoiceRecorder = ({ onRecordComplete, buttonText }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];
      
      mediaRecorder.current.ondataavailable = event => {
        audioChunks.current.push(event.data);
      };
      
      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64data = reader.result;
          onRecordComplete(base64data);
          setIsReady(true);
        };
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorder.current.start();
      setIsRecording(true);
      setIsReady(false);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Error: Could not access your microphone. Please ensure you have given permission.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && mediaRecorder.current.state === 'recording') {
      mediaRecorder.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="voice-recorder-container">
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`record-button ${isRecording ? 'recording' : ''}`}
      >
        {isRecording ? 'Stop Recording' : `Click to ${buttonText}`}
      </button>
      {isReady && <p className="success-message">Voice recorded successfully!</p>}
      {isRecording && <div className="recording-indicator"></div>}
    </div>
  );
};

export default VoiceRecorder;
