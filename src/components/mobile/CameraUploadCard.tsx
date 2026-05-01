import React, { useRef, useState, useEffect } from 'react';
import { Camera, X, Check, RefreshCw, Upload, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface CameraUploadCardProps {
  onCapture: (imageUri: string) => void;
  title: string;
  description: string;
}

export function CameraUploadCard({ onCapture, title, description }: CameraUploadCardProps) {
  const [isCapturing, setIsCapturing] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' },
        audio: false 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (err) {
      console.error("Camera access failed:", err);
      toast.error("Camera access failed. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCapturing(false);
    }
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setPhoto(dataUrl);
        stopCamera();
      }
    }
  };

  const handleRetake = () => {
    setPhoto(null);
    startCamera();
  };

  const handleConfirm = () => {
    if (photo) {
      onCapture(photo);
      setPhoto(null);
      setIsCapturing(false);
      toast.success("Document captured successfully");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhoto(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <Card className="overflow-hidden border-gray-100 rounded-3xl shadow-xl shadow-gray-200/50">
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black tracking-tight">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
          </div>
          <Badge className="bg-teal-50 text-teal-600 rounded-lg">SECURE</Badge>
        </div>

        {!isCapturing && !photo ? (
          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={startCamera}
              className="h-32 flex flex-col items-center justify-center gap-2 rounded-2xl bg-teal-600 text-white hover:bg-teal-700 transition-all font-bold"
            >
              <Camera size={32} />
              <span>Capture New</span>
            </Button>
            <label className="h-32 flex flex-col items-center justify-center gap-2 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 text-gray-500 hover:bg-gray-100 cursor-pointer transition-all font-bold group">
              <Upload size={32} className="group-hover:-translate-y-1 transition-transform" />
              <span>Upload Files</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
        ) : null}

        <AnimatePresence>
          {isCapturing && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="relative rounded-2xl overflow-hidden bg-black aspect-[4/3]"
            >
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-2 border-teal-500/50 rounded-2xl pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white/50 rounded-lg"></div>
              </div>
              <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6">
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="rounded-full bg-black/40 border-white/20 text-white hover:bg-black/60 w-12 h-12"
                  onClick={() => stopCamera()}
                >
                  <X />
                </Button>
                <button 
                  onClick={takePhoto}
                  className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center group"
                >
                  <div className="w-12 h-12 rounded-full bg-white group-active:scale-90 transition-transform shadow-lg" />
                </button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="rounded-full bg-black/40 border-white/20 text-white hover:bg-black/60 w-12 h-12"
                  onClick={() => {/* Toggle camera */}}
                >
                  <RefreshCw />
                </Button>
              </div>
            </motion.div>
          )}

          {photo && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100">
                <img src={photo} alt="Captured preview" className="w-full h-full object-cover" />
                <Badge className="absolute top-4 right-4 bg-black/50 text-white backdrop-blur-md">Preview</Badge>
              </div>
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 rounded-xl h-12 font-bold"
                  onClick={handleRetake}
                >
                  <RefreshCw size={18} className="mr-2" /> Retake
                </Button>
                <Button 
                  className="flex-1 rounded-xl h-12 bg-green-600 hover:bg-green-700 text-white font-bold"
                  onClick={handleConfirm}
                >
                  <Check size={18} className="mr-2" /> Confirm
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </Card>
  );
}
