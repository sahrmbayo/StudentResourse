"use client"; 

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function CardSlider() {
  const officers = [
    { name: "Eda", role: "Equity & Inclusion Officer", image: "/home.jpg" },
    { name: "Ana", role: "Activities & Engagement Officer", image: "/home.jpg" },
    { name: "Shaban", role: "Education Officer", image: "/shaban.jpg" },
    { name: "Darcy", role: "Postgraduate Officer", image: "/darcy.jpg" },
  ];

  return (
    <div className="max-w-4xl mx-2 md:mx-auto py-10">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        className="pb-10"
      >
        {officers.map((officer, index) => (
          <SwiperSlide key={index}>
            <div className="bg-gray-100 rounded-lg shadow-md p-4 flex flex-col items-center text-center">
              <img
                src={officer.image}
                alt={officer.name}
                className="w-34 h-34 object-cover rounded-full mb-2"
              />
              <h2 className="text-lg font-bold text-gray-900">{officer.name}</h2>
              <p className="text-sm text-gray-600 mb-3">{officer.role}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="flex justify-center items-center mt-2">
      <button className="text-gray-600 border-2 bg-none px-2">See More</button>
      </div>
    </div>
   
  );
}
