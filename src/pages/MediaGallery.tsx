// MediaGallery.tsx

"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
ChevronLeft,
ChevronRight,
X,
} from "lucide-react";
// Import the separate VideoCarousel component
import VideoCarousel from './VideoCarousel';

// 🚨 IMPORT DATA FROM THE NEW FILE 🚨
import { 
galleryItems, 
ALL_VIDEO_ITEMS, 
videoSet1, 
videoSet2, 
videoSet3, 
GalleryItem // Also import the type definition
} from './portfolioData';

// --- MEDIA GALLERY COMPONENT ---

export default function MediaGallery() {
const [selectedId, setSelectedId] = useState<number | null>(null);
const [imageGridIndex, setImageGridIndex] = useState(0);

// Combine all items for lightbox search
const allMediaItems = [...galleryItems, ...ALL_VIDEO_ITEMS];
const selectedItem = allMediaItems.find(
(item) => item.id === selectedId
);

const imagesPerSlide = 3
const totalImageSlides = Math.ceil(galleryItems.length / imagesPerSlide);
const currentImageSet = galleryItems.slice(
imageGridIndex * imagesPerSlide,
(imageGridIndex + 1) * imagesPerSlide
);

const nextImageGrid = () => {
setImageGridIndex((prev) => (prev + 1) % totalImageSlides);
};

const prevImageGrid = () => {
setImageGridIndex((prev) => (prev - 1 + totalImageSlides) % totalImageSlides);
};

const goToImageGrid = (index: number) => {
setImageGridIndex(index);
};


return (
<section id="gallery" className="relative z-30 py-20 px-4">
<div className="max-w-6xl mx-auto">
<motion.div
initial={{ opacity: 0, y: -20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
viewport={{ once: true }}
className="mb-12 text-center"
>
<h2 className="text-4xl md:text-5xl font-bold mb-4 text-cyan-300">
Media Gallery
</h2>
<p className="text-gray-400 text-lg">
Visual collection of digital creations
</p>
</motion.div>

{/* === IMAGE GRID CAROUSEL === */}
<div className="relative">
<div className="relative overflow-hidden rounded-lg border border-cyan-400/20 bg-[#020617]/50 backdrop-blur-sm p-6">
<AnimatePresence mode="wait">
<motion.div
key={'image-grid-' + imageGridIndex} 
initial={{ opacity: 0, x: 100 }}
animate={{ opacity: 1, x: 0 }}
exit={{ opacity: 0, x: -100 }}
transition={{ duration: 0.5, ease: "easeInOut" }}
className="flex justify-center gap-6 flex-wrap"

>
{currentImageSet.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => setSelectedId(item.id)}
                className="cursor-pointer group relative overflow-hidden rounded-lg w-[320px] h-[500px]"

              layoutId={item.id.toString()}
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 shadow-lg shadow-cyan-500/10"

              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-xs text-cyan-400 mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-sm font-bold line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="absolute inset-0 border border-cyan-400/20 group-hover:border-cyan-400/60 rounded-lg transition-colors duration-300" />
            </motion.div>
))}
</motion.div>
</AnimatePresence>
</div>

{/* Navigation buttons */}
<button
onClick={prevImageGrid}
className="absolute left-2 top-1/2 -translate-y-1/2 z-40 p-2 rounded-full bg-cyan-400/20 hover:bg-cyan-400/40 text-cyan-400 transition-all duration-300 hover:scale-110"
aria-label="Previous images"
>
<ChevronLeft className="w-6 h-6" />
</button>
<button
onClick={nextImageGrid}
className="absolute right-2 top-1/2 -translate-y-1/2 z-40 p-2 rounded-full bg-cyan-400/20 hover:bg-cyan-400/40 text-cyan-400 transition-all duration-300 hover:scale-110"
aria-label="Next images"
>
<ChevronRight className="w-6 h-6" />
</button>
</div>
    
{/* Image grid carousel indicators */}
<div className="flex justify-center gap-2 mt-6">
{Array.from({ length: totalImageSlides }).map((_, index) => (
<motion.button
key={index}
onClick={() => goToImageGrid(index)}
className={`h-2 rounded-full transition-all duration-300 ${
index === imageGridIndex
? "bg-cyan-400 w-8"
: "bg-cyan-400/30 w-2 hover:bg-cyan-400/50"
}`}
whileHover={{ scale: 1.2 }}
aria-label={`Go to image set ${index + 1}`}
/>
))}
</div>


{/* --- VIDEOS CAROUSEL SECTIONS (Using Reusable Component) --- */}
<section id="essential" className="mt-20"/>

<VideoCarousel 
title="Essential"
videos={videoSet1} 
/>
<section id="impact" className="mt-20"/>

<VideoCarousel 
title="Impact"
videos={videoSet2} 
/>
<section id="signature" className="mt-20"/>

<VideoCarousel 
title="Signature"
videos={videoSet3} 
/>


{/* --- Lightbox --- */}
<AnimatePresence>
{selectedItem && (
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
onClick={() => setSelectedId(null)}
className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
>
<motion.div
layoutId={selectedItem.id.toString()}
initial={{ scale: 0.9, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
exit={{ scale: 0.9, opacity: 0 }}
onClick={(e) => e.stopPropagation()}
className="relative max-w-4xl w-full"
>
<button
onClick={() => setSelectedId(null)}
className="absolute -top-10 right-0 text-white hover:text-cyan-400 transition-colors"
aria-label="Close Lightbox"
>
<X className="w-6 h-6" />
</button>
<img
src={selectedItem.image || "/placeholder.svg"}
className="w-full rounded-lg"
alt={selectedItem.title}
/>
<div className="mt-4 text-center">
<p className="text-gray-400">{selectedItem.title} ({selectedItem.category})</p>
</div>
</motion.div>
</motion.div>
)}
</AnimatePresence>
</div>
</section>
);
}