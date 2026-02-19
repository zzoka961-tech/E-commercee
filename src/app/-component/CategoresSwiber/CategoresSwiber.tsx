"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Image from 'next/image';



import { Autoplay } from 'swiper/modules';
import { Category } from '@/Types/product.type';

export default function CategoresSwiber({categores}:{categores:Category[]}) {
   
    
  return (
<>
<div className="container mx-auto w-[80%]">
      <Swiper
      spaceBetween={0}
      slidesPerView={5}
      modules={[Autoplay]}
      autoplay={{ delay: 700 }}
         breakpoints={{
          0: {
            slidesPerView: 3,
          },
          480: {
            slidesPerView: 3,
            
          },
          768: {
            slidesPerView: 4,
          
          },
          1024: {
            slidesPerView: 5,
          },
        }}

    >
      {categores?.map((categ:Category) => (
        <SwiperSlide key={categ._id}>
          <Image priority src={categ.image} width={400 } height={400} className='    w-full h-[120px]  sm:h-[150px] md:h-[180px] lg:h-[220px] xl:h-[260px] object-cover object-center rounded-lg' alt={categ.name} />
          <p>{categ.name}</p>
        </SwiperSlide>
      ))}
    </Swiper>
</div>


</>
  )
}
