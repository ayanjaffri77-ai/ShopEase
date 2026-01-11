// src/components/HeroSlider.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router";

const slides = [
  {
    title: "iPhone 15 Pro Max",
    subtitle: "Save up to ₹25,000 + No Cost EMI",
    price: "₹1,29,900",
    oldPrice: "₹1,54,900",
    img: "https://www.privacyclo.com/cdn/shop/files/Privacy_Jan_0_05_e7174b14-c430-4eb0-b080-1a8360385ce6.jpg?v=1738563893&width=1445",
    gradient: "from-purple-600 to-pink-600",
    btnColor: "text-purple-600",
  },
  {
    title: "MacBook Air M3",
    subtitle: "Light. Speed. Unbelievable Price.",
    price: "₹99,900",
    oldPrice: "₹1,14,900",
    img: "https://www.privacyclo.com/cdn/shop/files/Privacy_Jan_0_05_e7174b14-c430-4eb0-b080-1a8360385ce6.jpg?v=1738563893&width=1445",
    gradient: "from-blue-600 to-cyan-500",
    btnColor: "text-blue-600",
  },
  {
    title: "AirPods Pro 2",
    subtitle: "Free with select purchases!",
    price: "FREE",
    oldPrice: "Worth ₹26,900",
    img: "https://media.istockphoto.com/id/2162431408/photo/sleek-blue-headphones-on-white-background.jpg?s=612x612&w=0&k=20&c=WyQ-bUslLSnirpxZ6zJNQnht7jnEtCz0bSkfasG1cSc=",
    gradient: "from-green-600 to-emerald-600",
    btnColor: "text-green-600",
  },
];

export default function HomePageSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-800">
        Hot Deals Just For You
      </h2>

      <div className="relative rounded-2xl shadow-2xl overflow-hidden">
        {/* Slides */}
        <div className="relative h-96 md:h-[500px] lg:h-[600px]">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className={`bg-gradient-to-br ${slide.gradient} h-full`}>
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center h-full px-6 md:px-12">
                  {/* Text */}
                  <div className="text-white">
                    <h3 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                      {slide.title}
                    </h3>
                    <p className="text-xl mb-6 opacity-90">{slide.subtitle}</p>
                    <div className="text-5xl font-bold mb-8">
                      {slide.price}{" "}
                      {slide.oldPrice && (
                        <span className="text-3xl line-through opacity-70 ml-4">
                          {slide.oldPrice}
                        </span>
                      )}
                    </div>
                    <Link to={"/shop"} className={`inline-block bg-white ${slide.btnColor} font-bold px-8 py-4 rounded-full hover:scale-105 transition shadow-lg`}
                    >
                      Shop Now
                    </Link>
                  </div>

                  {/* Image */}
                  <div className="flex justify-center md:justify-end">
                    <img
                      src={slide.img}
                      alt={slide.title}
                      className="w-full max-w-md rounded-2xl shadow-2xl object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Prev/Next Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition hover:scale-110 z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="3" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition hover:scale-110 z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="3" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === current ? "bg-white w-10" : "bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}