import React, { useEffect, useRef, useState } from 'react';
import { X, Camera } from 'lucide-react';

interface QRScannerModalProps {
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string>('');
  const [hasPermission, setHasPermission] = useState<boolean>(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasPermission(true);
      } catch {
        setError('Kamera uchun ruxsat berilmadi yoki qurilmada kamera yoq.');
        setHasPermission(false);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      <div className="p-4 flex justify-end">
        <button 
          onClick={onClose}
          className="p-2 bg-[#2C2C2E] rounded-full text-white active:scale-95 transition-transform"
        >
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-full max-w-sm aspect-square relative rounded-3xl overflow-hidden border-2 border-dashed border-[#198754] mb-8 bg-[#1C1C1E] flex items-center justify-center">
          {error ? (
            <div className="text-muted p-4">
              <Camera size={48} className="mx-auto mb-4 opacity-50" />
              <p>{error}</p>
            </div>
          ) : (
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
          )}
          
          {hasPermission && (
            <div className="absolute inset-0 border-[40px] border-black/50 pointer-events-none" />
          )}
        </div>

        <h2 className="text-xl font-bold text-white mb-2">QR kodni skanerlang</h2>
        <p className="text-muted text-sm max-w-xs">
          Kamerani QR kodga qarating va avtomatik ravishda skanerlanadi
        </p>
      </div>
    </div>
  );
};
