import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSwipeable } from "react-swipeable";
import { Link } from "react-router-dom";

const Carousel = ({ slides, delay = 5000 }) => {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (i) => {
    setIndex(i);
  };

  // auto-slide
  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      nextSlide();
    }, delay);

    return () => resetTimeout();
  }, [index, delay, slides.length]);

  // swipe support
  const handlers = useSwipeable({
    onSwipedLeft: () => {
      resetTimeout();
      nextSlide();
    },
    onSwipedRight: () => {
      resetTimeout();
      prevSlide();
    },
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  // manual controls
  const handleNext = () => {
    resetTimeout();
    nextSlide();
  };

  const handlePrev = () => {
    resetTimeout();
    prevSlide();
  };

  const handleDotClick = (i) => {
    resetTimeout();
    goToSlide(i);
  };

  return (
    <div className="carousel-container" {...handlers}>
      <AnimatePresence>
        <motion.div
          key={index}
          className="slide"
          style={{ backgroundImage: `url(${slides[index].image})` }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
        >
          <div className="overlay">
            <motion.div
              className="text-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1>{slides[index].title}</h1>
              <p>{slides[index].subtitle}</p>
              <Link className="btn" to={slides[index].link}>{slides[index].buttonText}</Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* arrows */}
      <button className="arrow btn left" onClick={handlePrev}>
        ❮
      </button>
      <button className="arrow btn right" onClick={handleNext}>
        ❯
      </button>

      {/* dots */}
      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => handleDotClick(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
