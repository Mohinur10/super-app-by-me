import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Story } from '../api/stories';
import clsx from 'clsx';

interface StoriesModalProps {
  stories: Story[];
  initialIndex: number;
  onClose: () => void;
}

export const StoriesModal: React.FC<StoriesModalProps> = ({ stories, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);

  const currentStory = stories[currentIndex];
  const duration = (currentStory?.duration_seconds || 5) * 1000;

  useEffect(() => {
    setProgress(0);
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(newProgress);

      if (elapsed >= duration) {
        if (currentIndex < stories.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          onClose();
        }
      }
    }, 50);

    return () => clearInterval(interval);
  }, [currentIndex, duration, stories.length, onClose]);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  if (!currentStory) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Progress Bars */}
      <div className="absolute top-0 left-0 right-0 p-4 pt-12 flex space-x-1.5 z-10">
        {stories.map((story, idx) => (
          <div key={story.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
            <div 
              className={clsx(
                "h-full bg-white transition-all duration-75 ease-linear",
                idx < currentIndex ? "w-full" : idx === currentIndex ? "w-full" : "w-0"
              )}
              style={idx === currentIndex ? { width: `${progress}%` } : undefined}
            />
          </div>
        ))}
      </div>

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-16 right-4 z-10 p-2 bg-black/40 rounded-full text-white backdrop-blur-md"
      >
        <X size={24} />
      </button>

      {/* Click Areas for Prev/Next */}
      <div className="absolute inset-0 z-0 flex">
        <div className="w-1/3 h-full" onClick={handlePrev} />
        <div className="w-2/3 h-full" onClick={handleNext} />
      </div>

      {/* Story Content */}
      <div className="flex-1 w-full h-full relative">
        {currentStory.content ? (
          <div 
            className="w-full h-full" 
            dangerouslySetInnerHTML={{ __html: currentStory.content }} 
          />
        ) : (
          <img 
            src={currentStory.images?.[0] || currentStory.image_url} 
            alt={currentStory.title} 
            className="w-full h-full object-cover bg-black"
          />
        )}
      </div>
      
      {/* Action Button (Deeplink) */}
      {currentStory.deeplink && (
        <div className="absolute bottom-10 left-0 right-0 flex justify-center z-10">
          <a 
            href={currentStory.deeplink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            Batafsil
          </a>
        </div>
      )}
    </div>
  );
};
