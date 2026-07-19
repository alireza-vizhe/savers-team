"use client";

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
    image: "https://aparat.com/v/hwa8txo",
  },
  {
    id: 2,
    title: "فشن",
    desc: "Warm and stylish for weather.",
    price: "$120",
    image: "https://aparat.com/v/swfmvn8",
  },
  {
    id: 2,
    title: "فشن",
    desc: "Warm and stylish for weather.",
    price: "$120",
    image: "https://aparat.com/v/dtu0dx4",
  },
  {
    id: 2,
    title: "فشن",
    desc: "Warm and stylish for weather.",
    price: "$120",
    image: "https://aparat.com/v/fhm5olw",
  },
  {
    id: 2,
    title: "فشن",
    desc: "Warm and stylish for weather.",
    price: "$120",
    image: "https://aparat.com/v/cjcdi0d",
  },
];

export default function VideoSwiper() {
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
          {products.map((item) => (
            <SwiperSlide key={item.id}>

              <div className="video-wrapper">
  <iframe
    src={`https://www.aparat.com/video/video/embed/videohash/${item.image.split("/v/")[1]}/vt/frame`}
    title={item.title}
    allowFullScreen
    frameBorder="0"
    className="product-video"
  ></iframe>
</div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
   
  );
}