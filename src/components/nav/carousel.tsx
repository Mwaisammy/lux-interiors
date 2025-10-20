"use client";
import { useState, useEffect } from "react";
import { carouselData } from "./carouselData";

const SLIDE_DURATION = 4000; // 4 seconds per slide

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto slide + progress animation
  useEffect(() => {
    let startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const percentage = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(percentage);

      if (percentage < 100) {
        requestAnimationFrame(animate);
      } else {
        setCurrentIndex((prevIndex) =>
          prevIndex === carouselData.length - 1 ? 0 : prevIndex + 1
        );
        startTime = Date.now();
        setProgress(0);
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
    return () => setProgress(0);
  }, [currentIndex]);

  const { title, description } = carouselData[currentIndex];

  // Circle animation config
  const radius = 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="
        relative flex flex-col items-center justify-center 
        bg-gradient-to-br from-gray-900 to-gray-black/30 
        rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 
        transition-all duration-700 ease-in-out overflow-hidden
        h-[120px] sm:h-[180px] md:h-[250px] lg:h-[250px] 
        w-[90%] sm:w-[85%] md:w-[70%] lg:w-[80%] mx-auto
      "
    >
      {/* 🔵 Number counter with circular progress */}
      <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10">
        <svg
          className="absolute top-0 left-0"
          width="40"
          height="40"
          viewBox="0 0 40 40"
        >
          <circle
            cx="20"
            cy="20"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="4"
            fill="none"
          />
          <circle
            cx="20"
            cy="20"
            r={radius}
            stroke="#585a5c60"
            strokeWidth="4"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 20 20)"
          />
        </svg>
        <span className="text-[10px] sm:text-xs font-semibold text-white z-10 p-2 sm:p-3">
          {currentIndex + 1}/{carouselData.length}
        </span>
      </div>

      {/* Content */}
      <h2 className="text-base sm:text-lg md:text-2xl font-bold mb-2 text-white text-center px-2">
        {title}
      </h2>
      <p className="text-center text-xs sm:text-sm md:text-base text-white/90 max-w-md">
        {description}
      </p>

      {/* Dots indicator */}
      <div className="flex gap-2 mt-3 sm:mt-4">
        {carouselData.map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              i === currentIndex ? "bg-white" : "bg-gray-500/60"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
