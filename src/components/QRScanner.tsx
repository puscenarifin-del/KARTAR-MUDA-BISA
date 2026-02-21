
import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { X } from 'lucide-react';

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onClose: () => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScanSuccess, onClose }) => {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    // Initialize scanner
    const scanner = new Html5QrcodeScanner(
      "reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      },
      /* verbose= */ false
    );

    scanner.render(
      (decodedText) => {
        // Handle success
        onScanSuccess(decodedText);
        scanner.clear();
        onClose();
      },
      (error) => {
        // Handle failure (optional, usually too noisy to log)
        // console.warn(error);
      }
    );

    scannerRef.current = scanner;

    // Cleanup on unmount
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(error => {
          console.error("Failed to clear scanner", error);
        });
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Scan QR Code ID Digital</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-4">
          <div id="reader" className="w-full overflow-hidden rounded-2xl border-none"></div>
        </div>
        
        <div className="p-6 bg-slate-50 text-center">
          <p className="text-sm text-slate-500">
            Arahkan kamera ke QR Code pada Kartu Digital atau SK Karang Taruna
          </p>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;
