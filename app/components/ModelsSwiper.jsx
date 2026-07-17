"use client";

import "@google/model-viewer";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


const products = [
  {
    id: 1,
    title: "طبیعت",
    desc: "Premium cotton hoodie fabric.",
    price: "$79",
    image: "/images/app1.webp",
  },
  {
    id: 2,
    title: "فشن",
    desc: "Warm and stylish for weather.",
    price: "$120",
    image: "/images/app2.webp",
  },
];

export default function ModelSwiper() {
  return (
   <section className="clothing-section py-5">

      <div className="container">

        {/* <div className="text-center mb-5">
          <h2 className="text-white fw-bold">
            Featured Collection
          </h2>
          <p className="text-light">
            Discover our newest fashion arrivals.
          </p>
        </div> */}
        

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          spaceBetween={25}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            576: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            },
          }}
        >
          <SwiperSlide>
          <model-viewer
  src="/models/Three.glb"
  alt="AI Model"

  camera-controls
  auto-rotate
  auto-rotate-delay="0"
  rotation-per-second="20deg"

  ar
  ar-modes="webxr scene-viewer quick-look"
  ar-scale="auto"
  ar-placement="floor"

  environment-image="legacy"

  exposure="1.5"

  shadow-intensity="1"
  shadow-softness="0.8"

  interaction-prompt="auto"

  style={{
    width: "100%",
    height: "300px",
    backgroundColor: "#141210",
    borderRadius: "20px",
  }}
/>
          </SwiperSlide>
          <SwiperSlide>
          <model-viewer
  src="/models/eight.glb"
  alt="AI Model"

  camera-controls
  auto-rotate
  auto-rotate-delay="0"
  rotation-per-second="20deg"

  ar
  ar-modes="webxr scene-viewer quick-look"
  ar-scale="auto"
  ar-placement="floor"

  environment-image="legacy"

  exposure="1.5"

  shadow-intensity="1"
  shadow-softness="0.8"

  interaction-prompt="auto"

  style={{
    width: "100%",
    height: "300px",
    backgroundColor: "#141210",
    borderRadius: "20px",
  }}
/>
          </SwiperSlide>
        </Swiper>

      </div>

    </section>
   
  );
}