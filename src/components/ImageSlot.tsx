import React, { useState, useEffect, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageSlotProps {
  storageKey: 'profile_photo' | 'college_photo';
  label: string;
  className?: string;
  aspectRatioClass?: string; // e.g. "aspect-square" or "aspect-video"
  defaultPlaceholderType: 'profile' | 'college' | 'project-leaderboard' | 'project-analytics' | 'project-security' | 'project-portfolio';
}

export const ImageSlot: React.FC<ImageSlotProps> = ({
  storageKey,
  label,
  className = '',
  aspectRatioClass = 'aspect-square',
  defaultPlaceholderType,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load existing image from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setImageSrc(saved);
    }
  }, [storageKey]);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setImageSrc(result);
        localStorage.setItem(storageKey, result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageSrc(null);
    localStorage.removeItem(storageKey);
  };

  // Helper to render the custom futuristic vector placeholder SVGs
  const renderDefaultPlaceholder = () => {
    if (defaultPlaceholderType === 'profile') {
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-35 text-white p-6 transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:opacity-60">
          {/* Cyberpunk portrait abstract vector */}
          <circle cx="50" cy="40" r="18" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M50 22 L50 15 M32 40 L25 40 M68 40 L75 40" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M22 80 C22 65 32 58 50 58 C68 58 78 65 78 80" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <rect x="5" y="5" width="90" height="90" rx="4" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" fill="none" />
          <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 5" fill="none" />
        </svg>
      );
    }

    if (defaultPlaceholderType === 'college') {
      return (
        <svg viewBox="0 0 100 60" className="w-full h-full opacity-30 text-white p-6 transition-all duration-700 ease-in-out group-hover:scale-102 group-hover:opacity-50">
          {/* Abstract University building / classical architecture lines */}
          <path d="M10 50 L90 50 M15 50 L15 30 L25 30 L25 50 M35 50 L35 25 L45 25 L45 50 M55 50 L55 25 L65 25 L65 50 M75 50 L75 30 L85 30 L85 50" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M30 25 L50 10 L70 25 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <circle cx="50" cy="22" r="4" stroke="currentColor" strokeWidth="1" fill="none" />
          {/* Scientific grid lines */}
          <line x1="50" y1="10" x2="50" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="10" y1="35" x2="90" y2="35" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
        </svg>
      );
    }

    // Default project visualizers
    return (
      <svg viewBox="0 0 100 60" className="w-full h-full opacity-25 text-white p-6 transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:opacity-50">
        <rect x="10" y="10" width="80" height="40" rx="3" stroke="currentColor" strokeWidth="1" fill="none" />
        <path d="M10 20 L90 20 M30 10 L30 50" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="50" cy="35" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
        <path d="M65 30 L75 40 M65 40 L75 30" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`group relative flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-500 ease-in-out ${aspectRatioClass} ${
        isDragging
          ? 'border-brand-white bg-brand-gray-900 shadow-[0_0_20px_rgba(255,255,255,0.15)]'
          : 'border-white/10 hover:border-white/20 bg-black/40'
      } border-2 border-dashed rounded-lg ${className}`}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {imageSrc ? (
        <>
          {/* Image with grayscale to color hover transition */}
          <img
            src={imageSrc}
            alt={label}
            className="w-full h-full object-cover transition-all duration-700 ease-in-out filter grayscale hover:grayscale-0 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />

          {/* Remove image overlay */}
          <button
            onClick={removeImage}
            className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/80 hover:bg-brand-white hover:text-brand-black text-brand-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 hover:scale-110 shadow-lg border border-white/10"
            title="Remove Image"
          >
            <X size={14} />
          </button>
          
          <div className="absolute inset-x-0 bottom-0 py-2 bg-black/70 text-[10px] tracking-widest font-mono text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-t border-white/5 uppercase">
            Click to replace
          </div>
        </>
      ) : (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
          {/* Animated visualizer behind */}
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            {renderDefaultPlaceholder()}
          </div>

          <div className="z-10 flex flex-col items-center text-center px-4">
            <div className="p-3 rounded-full bg-brand-gray-900/80 border border-white/5 mb-3 group-hover:border-white/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <Upload size={18} className="text-brand-gray-400 group-hover:text-brand-white transition-colors duration-300" />
            </div>
            <p className="font-mono text-xs text-brand-gray-200 tracking-wider font-semibold mb-1 group-hover:text-brand-white transition-colors duration-300">
              {label}
            </p>
            <p className="font-sans text-[10px] text-brand-gray-500 tracking-wide">
              Drag & drop or click to upload
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
