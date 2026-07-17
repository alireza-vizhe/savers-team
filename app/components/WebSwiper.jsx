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
    image: "/images/web-2.png",
  },
  {
    id: 2,
    title: "فشن",
    desc: "Warm and stylish for weather.",
    price: "$120",
    image: "/images/web3.jpg",
  },
  {
    id: 3,
    title: "مبلمان",
    desc: "Comfortable everyday.",
    price: "$35",
    image: "/images/web4.png",
  },
  {
    id: 4,
    title: "ساعت",
    desc: "Slim fit premium denim.",
    price: "$68",
    image: "/images/web5.jpg",
  },
  {
    id: 5,
    title: "طبیعت",
    desc: "Luxury genuine leather.",
    price: "$199",
    image: "/images/web-2.png",
  },
  {
    id: 6,
    title: "مبلمان",
    desc: "Lightweight running shoes.",
    price: "$110",
    image: "/images/web4.png",
  },
];

export default function WebSwiper() {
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

              <div className="glass-card p-3">

                <img
                  src={item.image}
                  className="product-image"
                  alt={item.title}
                />

                <div className="p-3">

                  {/* <h4>{item.title}</h4> */}

                  {/* <p>{item.desc}</p> */}

                  {/* <div className="d-flex justify-content-between align-items-center mt-3">

                    <span className="price">
                      {item.price}
                    </span>

                    <button className="buy-btn">
                      Buy Now
                    </button>

                  </div> */}

                </div>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
   
  );
}