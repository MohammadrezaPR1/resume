import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, X, Maximize2 } from 'lucide-react';

const ProjectImageSlider = ({ images, altPrefix = 'Project screenshot', viewLabel = 'Preview' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
      if (e.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % images.length);
      if (e.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, images.length]);

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <div
        className="relative w-full h-52 overflow-hidden rounded-t-2xl border-b border-border-subtle bg-canvas group/slider cursor-pointer select-none"
        onClick={() => setIsModalOpen(true)}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${altPrefix} ${currentIndex + 1}`}
            loading="lazy"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full object-cover group-hover/slider:scale-[1.02] transition-transform duration-300"
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-transparent pointer-events-none" />

        <div className="absolute top-3 right-3 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-200 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 bg-surface/90 text-text-primary px-2.5 py-1 rounded-md text-xs font-medium border border-border-strong">
            <Maximize2 size={12} />
            {viewLabel}
          </span>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={prevSlide}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 bg-surface/85 text-text-primary p-1.5 rounded-lg border border-border-subtle opacity-0 group-hover/slider:opacity-100 transition-opacity hover:bg-surface-elevated z-10"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={nextSlide}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-surface/85 text-text-primary p-1.5 rounded-lg border border-border-subtle opacity-0 group-hover/slider:opacity-100 transition-opacity hover:bg-surface-elevated z-10"
            >
              <ChevronRight size={16} />
            </button>

            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 z-10 bg-surface/80 px-2 py-1 rounded-md border border-border-subtle">
              <span className="text-[11px] font-mono-label text-text-secondary">
                {currentIndex + 1} / {images.length}
              </span>
            </div>
          </>
        )}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-canvas/95 p-4 md:p-8"
                onClick={() => setIsModalOpen(false)}
              >
                <button
                  type="button"
                  aria-label="Close modal"
                  className="absolute top-4 right-4 md:top-6 md:right-6 text-text-secondary hover:text-text-primary bg-surface border border-border-subtle hover:border-border-strong p-2 rounded-lg transition-colors z-[110]"
                  onClick={() => setIsModalOpen(false)}
                >
                  <X size={20} />
                </button>

                <div
                  className="relative w-full h-[75vh] md:h-auto max-w-5xl md:aspect-video rounded-xl overflow-hidden bg-surface border border-border-subtle"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={images[currentIndex]}
                    alt={`${altPrefix} ${currentIndex + 1}`}
                    className="w-full h-full object-contain"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous image"
                        onClick={prevSlide}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-surface/90 text-text-primary p-2.5 rounded-lg border border-border-subtle hover:bg-surface-elevated transition-colors z-10"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next image"
                        onClick={nextSlide}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-surface/90 text-text-primary p-2.5 rounded-lg border border-border-subtle hover:bg-surface-elevated transition-colors z-10"
                      >
                        <ChevronRight size={20} />
                      </button>

                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 bg-surface/90 px-3 py-1.5 rounded-lg border border-border-subtle">
                        <span className="text-xs font-mono-label text-text-secondary">
                          {currentIndex + 1} / {images.length}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};

export default ProjectImageSlider;
