
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CameraIcon, XCircleIcon, SpinnerIcon } from './icons/Icons';
import { resizeImage } from '../lib/imageUtils';

interface CameraModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCapture: (imageData: { mimeType: string; data: string; preview: string }) => void;
    t: any;
}

export const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose, onCapture, t }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isCameraReady, setIsCameraReady] = useState(false);

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
    }, []);

    useEffect(() => {
        const startCamera = async () => {
            if (isOpen) {
                setError(null);
                setIsCameraReady(false);
                try {
                    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                    streamRef.current = stream;
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                } catch (err) {
                    console.error("Error accessing camera:", err);
                    setError(t.imageUpload.cameraError);
                }
            } else {
                stopCamera();
            }
        };
        startCamera();

        return () => {
            stopCamera();
        };
    }, [isOpen, stopCamera, t.imageUpload.cameraError]);

    const handleCanPlay = () => {
        setIsCameraReady(true);
    };
    
    const handleCapture = async () => {
        if (videoRef.current && isCameraReady) {
            const video = videoRef.current;
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg');
                try {
                    const resizedDataUrl = await resizeImage(dataUrl, 800, 800);
                    const base64String = resizedDataUrl.split(',')[1];
                    onCapture({
                        mimeType: 'image/jpeg',
                        data: base64String,
                        preview: resizedDataUrl
                    });
                    onClose();
                } catch (err) {
                    console.error("Error processing captured image:", err);
                    setError(t.imageUpload.imageProcessError);
                }
            }
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative">
                 <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                    <XCircleIcon className="h-8 w-8" />
                </button>
                <h3 className="text-xl font-bold text-center mb-4">{t.imageUpload.useCamera}</h3>
                <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
                    <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        muted
                        onCanPlay={handleCanPlay}
                        className="w-full h-full object-cover" 
                    />
                    {!isCameraReady && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                            <SpinnerIcon className="h-8 w-8 animate-spin mb-2" />
                            <p>{t.loading}</p>
                        </div>
                    )}
                </div>
                {error && <p className="text-red-500 text-center mt-4">{error}</p>}
                <div className="mt-6 flex justify-center">
                    <button
                        onClick={handleCapture}
                        disabled={!isCameraReady}
                        className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-full shadow-lg hover:bg-primary-dark transition-transform transform hover:scale-110 disabled:bg-gray-400"
                    >
                        <CameraIcon className="h-6 w-6" />
                        <span>{t.imageUpload.takePicture}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
