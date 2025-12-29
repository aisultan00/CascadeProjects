// client/src/components/OralResponseRecorder.jsx

import React, { useState, useRef } from 'react';
import { Mic, StopCircle, Send } from 'lucide-react';

/**
 * A component for recording and uploading audio/video responses.
 */
const OralResponseRecorder = ({ onUpload }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaBlob, setMediaBlob] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const handleStartRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    mediaRecorderRef.current.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };
    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      setMediaBlob(blob);
      chunksRef.current = [];
    };
    mediaRecorderRef.current.start();
    setIsRecording(true);
  };

  const handleStopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const handleUpload = () => {
    if (mediaBlob) {
      onUpload(mediaBlob);
      setMediaBlob(null);
    }
  };

  return (
    <div className="bg-card p-6 rounded-lg shadow-soft">
      <div className="flex items-center justify-center space-x-4">
        {!isRecording ? (
          <button onClick={handleStartRecording} className="flex items-center justify-center h-16 w-16 rounded-full bg-green-500 text-white hover:bg-green-600">
            <Mic className="h-8 w-8" />
          </button>
        ) : (
          <button onClick={handleStopRecording} className="flex items-center justify-center h-16 w-16 rounded-full bg-red-500 text-white hover:bg-red-600">
            <StopCircle className="h-8 w-8" />
          </button>
        )}
        {mediaBlob && (
          <button onClick={handleUpload} className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-white hover:bg-primary/90">
            <Send className="h-8 w-8" />
          </button>
        )}
      </div>
      {mediaBlob && (
        <div className="mt-4">
          <video src={URL.createObjectURL(mediaBlob)} controls className="w-full rounded-lg" />
        </div>
      )}
    </div>
  );
};

export default OralResponseRecorder;
