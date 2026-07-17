"use client";

import dynamic from "next/dynamic";

const ModelViewer = dynamic(
  () => import("./ModelViewer"),
  {
    ssr: false,
  }
);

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
          <ModelViewer src="/models/Three.glb" />
          </SwiperSlide>
          <SwiperSlide>
          <ModelViewer src="/models/eight.glb" />
          </SwiperSlide>
        </Swiper>

      </div>

    </section>
   
  );
}