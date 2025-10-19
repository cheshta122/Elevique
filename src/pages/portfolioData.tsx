// portfolioData.ts

export interface GalleryItem {
  id: number;
  title: string;
  // 'image' field must use the Direct View Link (uc?id...) or local image
  image: string; 
  category: string;
  type: "image" | "video";
  // 'driveLink' field for videos must use the Preview Embed Link (/file/d/.../preview)
  driveLink?: string | null; 
}

// --- IMAGE DATA (from public/images folder) ---
export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "",
    image: "/1.jpg",
    category: "",
    type: "image",
  },
  {
    id: 2,
    title: "",
    image: "/2.jpg",
    category: "",
    type: "image",
  },
  {
    id: 3,
    title: "",
    image: "/3.jpg",
    category: "",
    type: "image",
  },
  {
    id: 4,
    title: "",
    image: "/4.jpg",
    category: "",
    type: "image",
  },
  {
    id: 5,
    title: "",
    image: "/5.jpg",
    category: "",
    type: "image",
  },
  {
    id: 6,
    title: "",
    image: "/6.jpg",
    category: "",
    type: "image",
  },
  {
    id: 7,
    title: "",
    image: "/7.jpg",
    category: "",
    type: "image",
  },
  {
    id: 8,
    title: "",
    image: "/8.jpg",
    category: "",
    type: "image",
  },
  {
    id: 9,
    title: "",
    image: "/9.jpg",
    category: "",
    type: "image",
  },
];

// --- VIDEO DATA (UNCHANGED) ---
export const ALL_VIDEO_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/Scxbta8XWNo/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/Scxbta8XWNo?rel=0&modestbranding=1",
  },
  {
    id: 2,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/g_KfFz_5XrA/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/g_KfFz_5XrA?rel=0&modestbranding=1",
  },
  {
    id: 3,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/kfNN-n93-ho/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/kfNN-n93-ho?rel=0&modestbranding=1",
  },
  {
    id: 4,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/KtU1ZogD0MY/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/KtU1ZogD0MY?rel=0&modestbranding=1",
  },
  {
    id: 5,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/xS8HD6e3kBw/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/xS8HD6e3kBw?rel=0&modestbranding=1",
  },
  {
    id: 6,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/uTME8DIQMAI/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/uTME8DIQMAI?rel=0&modestbranding=1",
  },
  {
    id: 7,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/qwIQ0fdW8Dc/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/qwIQ0fdW8Dc?rel=0&modestbranding=1",
  },
  {
    id: 8,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/cRaZvU_zBEs/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/cRaZvU_zBEs?rel=0&modestbranding=1",
  },
  {
    id: 9,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/9lZgKxmObUg/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/9lZgKxmObUg?rel=0&modestbranding=1",
  },
  {
    id: 10,
    title: "",
    category: "",
    image: "https://img.youtube.com/vi/WRF-yre1Cyw/hqdefault.jpg",
    type: "video",
    driveLink: "https://www.youtube.com/embed/WRF-yre1Cyw?rel=0&modestbranding=1",
  },
];

// Combine all items for easy access, ensuring unique IDs.
export const ALL_GALLERY_ITEMS = [...galleryItems, ...ALL_VIDEO_ITEMS];

// Independent content sets for the three carousels
export const videoSet1: GalleryItem[] = [
  ALL_VIDEO_ITEMS[0],
  ALL_VIDEO_ITEMS[1],
  ALL_VIDEO_ITEMS[2],
];

export const videoSet2: GalleryItem[] = [
  ALL_VIDEO_ITEMS[2],
  ALL_VIDEO_ITEMS[3],
  ALL_VIDEO_ITEMS[4],
];

export const videoSet3: GalleryItem[] = [
  ALL_VIDEO_ITEMS[5],
  ALL_VIDEO_ITEMS[6],
  ALL_VIDEO_ITEMS[7],
  ALL_VIDEO_ITEMS[8],
  ALL_VIDEO_ITEMS[9],
];

export const getShuffledGalleryItems = (): GalleryItem[] => {
  const shuffled = [...galleryItems];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
