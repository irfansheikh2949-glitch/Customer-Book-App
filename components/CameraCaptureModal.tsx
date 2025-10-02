import React, { useRef, useEffect, useState } from 'react';
import { X } from './icons';

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (dataUrl: string) => void;
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({ isOpen, onClose, onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      let activeStream: MediaStream;
      const startCamera = async () => {
        try {
          setError(null);
          activeStream = await navigator.mediaDevices.getUserMedia({ video: true });
          setStream(activeStream);
          if (videoRef.current) {
            videoRef.current.srcObject = activeStream;
          }
        } catch (err) {
          console.error("Error accessing camera:", err);
          setError("Could not access the camera. Please check permissions.");
        }
      };
      startCamera();

      return () => {
        if (activeStream) {
          activeStream.getTracks().forEach(track => track.stop());
        }
        setStream(null);
      };
    }
  }, [isOpen]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[60] p-4">
      <div className="bg-black rounded-2xl shadow-2xl w-full max-w-lg relative overflow-hidden">
        <video ref={videoRef} autoPlay playsInline className="w-full h-auto" />
        <canvas ref={canvasRef} className="hidden" />

        {error && (
            <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white p-4 text-center">
                <p className="font-semibold">Camera Error</p>
                <p className="text-sm">{error}</p>
                 <button onClick={onClose} className="mt-4 bg-white/20 text-white font-semibold py-2 px-4 rounded-lg">
                    Close
                </button>
            </div>
        )}
        
        {!error && stream && (
            <>
                <div className="absolute top-4 right-4">
                    <button onClick={onClose} className="text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition">
                        <X size={24} />
                    </button>
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                    <button 
                        onClick={handleCapture} 
                        className="w-20 h-20 bg-white rounded-full border-4 border-black/30 flex items-center justify-center shadow-lg hover:scale-105 transition"
                        aria-label="Take Photo"
                    >
                       <div className="w-16 h-16 bg-white rounded-full border-2 border-black/30"></div>
                    </button>
                </div>
            </>
        )}
      </div>
    </div>
  );
};