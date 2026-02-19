
"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';


import Image from "next/image"
import img1 from "../../../../public/grocery-banner-2.jpeg"
import img2 from "../../../../public/grocery-banner.png"
import img3 from "../../../../public/slider-image-1.jpeg"
import img4 from "../../../../public/slider-image-2.jpeg"
import img5 from "../../../../public/slider-image-3.jpeg"
import { Autoplay } from 'swiper/modules';





export default function MainSlider() {
  return (
<>
  <div className="container w-[80%] mx-auto my-5 px-3">
    <div className="flex flex-col lg:flex-row ">

      {/* ===== Slider ===== */}
      <div className="w-full lg:w-3/4">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          modules={[Autoplay]}
          autoplay={{ delay: 600 }}
        >
          <SwiperSlide>
            <Image
             priority
              src={img1}
              alt="slider"
              className="w-full h-[220px] sm:h-[300px] lg:h-[400px] object-cover"
            />
          </SwiperSlide>

          <SwiperSlide>
            <Image
             priority
              src={img4}
              alt="slider"
              className="w-full h-[220px] sm:h-[300px] lg:h-[400px] object-cover"
            />
          </SwiperSlide>

          <SwiperSlide>
            <Image
            priority
              src={img5}
              alt="slider"
              className="w-full h-[220px] sm:h-[300px] lg:h-[400px] object-cover"
            />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* ===== Side Images ===== */}
      <div className="w-full lg:w-1/4 flex lg:flex-col">
        <Image
         priority
          src={img2}
          alt="side"
          className="w-1/2 lg:w-full h-[150px] lg:h-[200px] object-cover"
        />
        <Image
         priority
          src={img4}
          alt="side"
          className="w-1/2 lg:w-full h-[150px] lg:h-[200px] object-cover"
        />
      </div>

    </div>
  </div>
</>

  )
}
