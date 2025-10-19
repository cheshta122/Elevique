// VideoCarousel.tsx

"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'; 

// --- TYPE DEFINITION ---
// Define the expected structure of a video item for clarity and safety
interface VideoItem {
  id: number;
  title?: string;
  category?: string;
  image: string; // The Google Drive Direct View Link (Thumbnail)
  driveLink?: string | null; // The Google Drive Preview Embed Link (Video)
  type: string;
}

interface VideoCarouselProps {
  title: string;
  videos: VideoItem[];
}


// --- REUSABLE VIDEO CAROUSEL COMPONENT ---

const VideoCarousel: React.FC<VideoCarouselProps> = ({ title, videos }) => {
  // State is localized to this component instance
  const [videoCarouselIndex, setVideoCarouselIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false); 
  
  // Safety check
  if (!videos || videos.length === 0) {
  return null;
  }
  
  const currentVideo = videos[videoCarouselIndex];

  const nextVideoSlide = () => {
  // Reset playback state on navigation
  setIsPlaying(false);
  setVideoCarouselIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideoSlide = () => {
  // Reset playback state on navigation
  setIsPlaying(false);
  setVideoCarouselIndex(
  (prev) => (prev - 1 + videos.length) % videos.length
  );
  };

  const handlePlayClick = () => {
  // Start playing if a valid driveLink exists
  if (currentVideo.driveLink) {
  setIsPlaying(true); 
  }
  };

  const goToVideoSlide = (index: number) => {
  setIsPlaying(false);
  setVideoCarouselIndex(index);
  };

  return (
  <div className="mb-16">
  <motion.h3
  initial={{ opacity: 0, x: -20 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
  className="text-2xl font-bold mb-6 text-blue-300"
  >
  {title}
  </motion.h3>

  {/* === VIDEO CAROUSEL CONTAINER === */}
  <div className="relative overflow-hidden rounded-lg border border-blue-400/20 h-96 md:h-[500px] bg-[#020617]/50 backdrop-blur-sm group">
  <AnimatePresence mode="wait">
  <motion.div
  key={`video-${videoCarouselIndex}-${title}`} // Unique key for animation
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -100 }}
  transition={{ duration: 0.5, ease: "easeInOut" }}
  className="absolute inset-0"
  >
  
  {/* --- VIDEO PLAYER / THUMBNAIL LOGIC --- */}
  {isPlaying && currentVideo.driveLink ? (
  // 1. SHOW GOOGLE DRIVE VIDEO (iframe)
  <iframe
  // Appending ?autoplay=1 to start playing immediately
  src={`${currentVideo.driveLink}?autoplay=1`} 
  frameBorder="0"
  allow="autoplay; fullscreen; picture-in-picture"
  allowFullScreen
  className="w-full h-full object-cover"
  title={currentVideo.title || "Featured Video"}
  />
  ) : (
  // 2. SHOW THUMBNAIL AND PLAY BUTTON
  <>
  <img
  src={currentVideo.image}
  alt={currentVideo.title || "Featured Video"}
  className="w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />

  {/* === TEXT OVERLAY === */}
  <div className="absolute bottom-6 left-6 z-10">
  <p className="text-sm text-blue-200 mb-1">{currentVideo.category || "General"}</p>
  <h3 className="text-2xl font-bold text-white">{currentVideo.title || "Video Title"}</h3>
  </div>

  {/* === PLAY BUTTON === */}
  {currentVideo.driveLink && (
  <motion.div
  onClick={handlePlayClick} // Triggers the iframe load
  initial={{ scale: 0.8, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.3 }}
  className="absolute inset-0 flex items-center justify-center cursor-pointer z-20"
  >
  <motion.div
  animate={{ scale: [1, 1.1, 1] }}
  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
  className="p-4 rounded-full bg-blue-400/30 backdrop-blur-sm border border-blue-400/50"
  >
  <Play className="w-8 h-8 text-blue-300 fill-blue-300" />
  </motion.div>
  </motion.div>
  )}
  </>
  )}
  
  </motion.div>
  </AnimatePresence>

  {/* === SLIDER CONTROLS (Always visible and overlaying) === */}
  <button
  onClick={prevVideoSlide}
  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-blue-400/20 hover:bg-blue-400/40 p-2 rounded-full backdrop-blur-sm z-30"
  aria-label="Previous video"
  >
  <ChevronLeft className="w-5 h-5 text-blue-300" />
  </button>

  <button
  onClick={nextVideoSlide}
  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-blue-400/20 hover:bg-blue-400/40 p-2 rounded-full backdrop-blur-sm z-30"
  aria-label="Next video"
  >
  <ChevronRight className="w-5 h-5 text-blue-300" />
  </button>

  {/* === DOT INDICATORS === */}
  <div className="absolute bottom-4 right-6 flex gap-2 z-30">
  {videos.map((_, i) => (
  <button
  key={i}
  onClick={() => goToVideoSlide(i)}
  className={`w-3 h-2 rounded-full transition-all ${
  i === videoCarouselIndex ? "bg-blue-400 w-5" : "bg-blue-300/40 w-2"
  }`}
  />
  ))}
  </div>
  </div>
  </div>
  );
};

export default VideoCarousel;