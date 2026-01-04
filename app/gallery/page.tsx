"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

interface GalleryImage {
  id: string;
  src: string;
  category: string;
  alt: string;
}

// Image paths organized by category in /public/images/gallery/
// Use SEO-friendly filenames: descriptive, hyphenated, lowercase
const galleryImages: GalleryImage[] = [
  // Tournaments - Store images in /public/images/gallery/tournaments/
  { id: "1", src: "/images/gallery/tournaments/coach-alexander-tournament-lagos.jpg", category: "Tournaments", alt: "Knights of Tomorrow Chess Championship - Lagos Tournament" },
  { id: "2", src: "/images/gallery/tournaments/youth-chess-competition-action.jpg", category: "Tournaments", alt: "Youth chess tournament action shot - competitive play" },
  { id: "3", src: "/images/gallery/tournaments/knights-of-tomorrow-championship.jpg", category: "Tournaments", alt: "Knights of Tomorrow Chess Championship - youth competition" },
  { id: "4", src: "/images/gallery/tournaments/tournament-awards-ceremony.jpg", category: "Tournaments", alt: "Chess tournament awards ceremony - trophy presentation" },
  { id: "5", src: "/images/gallery/tournaments/competitive-chess-play.jpg", category: "Tournaments", alt: "Competitive chess play - tournament match" },
  { id: "6", src: "/images/gallery/tournaments/tournament-participants-group.jpg", category: "Tournaments", alt: "Tournament participants - group photo" },
  
  // Coaching Sessions - Store images in /public/images/gallery/coaching/
  { id: "7", src: "/images/gallery/coaching/chess-coaching-school-student.jpg", category: "Coaching Sessions", alt: "Chess coaching session with school student - one-on-one lesson" },
  { id: "8", src: "/images/gallery/coaching/private-chess-lesson.jpg", category: "Coaching Sessions", alt: "Private chess lesson - individual coaching" },
  { id: "9", src: "/images/gallery/coaching/teaching-chess-fundamentals.jpg", category: "Coaching Sessions", alt: "Teaching chess fundamentals - strategy instruction" },
  { id: "10", src: "/images/gallery/coaching/student-learning-chess-session.jpg", category: "Coaching Sessions", alt: "Student learning chess session - mentorship" },
  { id: "11", src: "/images/gallery/coaching/chess-strategy-discussion.jpg", category: "Coaching Sessions", alt: "Chess strategy discussion - tactical analysis" },
  { id: "12", src: "/images/gallery/coaching/chess-mentorship-moment.jpg", category: "Coaching Sessions", alt: "Chess mentorship moment - coaching interaction" },
  
  // Awards - Store images in /public/images/gallery/awards/
  { id: "13", src: "/images/gallery/awards/trophy-presentation-ceremony.jpg", category: "Awards", alt: "Chess trophy presentation ceremony - award recognition" },
  { id: "14", src: "/images/gallery/awards/championship-medal-winner.jpg", category: "Awards", alt: "Championship medal winner - achievement celebration" },
  { id: "15", src: "/images/gallery/awards/chess-achievement-recognition.jpg", category: "Awards", alt: "Chess achievement recognition - awards ceremony" },
  { id: "16", src: "/images/gallery/awards/winner-celebration-trophy.jpg", category: "Awards", alt: "Winner celebration with trophy - championship moment" },
  
  // Group Training - Store images in /public/images/gallery/group-training/
  { id: "17", src: "/images/gallery/group-training/school-chess-program.jpg", category: "Group Training", alt: "School chess program - group training session" },
  { id: "18", src: "/images/gallery/group-training/group-coaching-session.jpg", category: "Group Training", alt: "Group chess coaching session - team training" },
  { id: "19", src: "/images/gallery/group-training/community-chess-class.jpg", category: "Group Training", alt: "Community chess class - group learning" },
  { id: "20", src: "/images/gallery/group-training/team-chess-training.jpg", category: "Group Training", alt: "Team chess training - workshop activity" },
  { id: "21", src: "/images/gallery/group-training/chess-workshop-activity.jpg", category: "Group Training", alt: "Chess workshop activity - group session" },
];

const categories = ["All", "Tournaments", "Coaching Sessions", "Awards", "Group Training"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (image: GalleryImage) => {
    setSelectedImage(image);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  // Handle ESC key to close lightbox
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
        document.body.style.overflow = "unset";
      }
    };

    if (selectedImage) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [selectedImage]);

  return (
    <main className="w-full">
      {/* Header Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-bg-light)] via-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-4">
            Moments in Chess
          </h1>
          <p className="text-xl text-gray-700">
            A visual journey of tournaments, training, and triumphs.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-16 z-40 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-[var(--color-charcoal)] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid - Masonry Layout */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-auto">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => openLightbox(image)}
                className="relative cursor-pointer group overflow-hidden rounded-lg bg-gray-200"
                style={{ minHeight: "250px" }}
              >
                {/* Placeholder Image - Replace with actual image */}
                {/* 
                  TODO: Replace this div with Next.js Image component:
                  import Image from "next/image";
                  <Image 
                    src={image.src} 
                    alt={image.alt} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  
                  Make sure to add your actual images to the public/gallery/ folder
                  and update the src paths in the galleryImages array above.
                */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] flex items-center justify-center p-4">
                  <div className="text-center text-white opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="text-sm font-medium">{image.category}</div>
                    <div className="text-xs mt-1">{image.alt}</div>
                  </div>
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300" />
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-[var(--color-gold)] transition-colors z-10 bg-black bg-opacity-50 rounded-full p-2"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Placeholder Image - Replace with actual image */}
            {/* 
              TODO: Replace this div with Next.js Image component:
              import Image from "next/image";
              <Image 
                src={selectedImage.src} 
                alt={selectedImage.alt} 
                width={1200}
                height={800}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
                priority
              />
            */}
            <div className="w-full h-full max-w-6xl max-h-[90vh] bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)] rounded-lg flex items-center justify-center">
              <div className="text-center text-white p-8">
                <div className="text-2xl font-bold mb-4">{selectedImage.alt}</div>
                <div className="text-lg opacity-80">{selectedImage.category}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

