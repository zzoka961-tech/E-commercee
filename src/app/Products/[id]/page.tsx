import { productDetails } from '@/Api/ProductDetailsApi'
import Addbtn from '@/app/-component/Addbtn'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { getrelatedcategory } from '@/productCategoryachion/relatedproduct.action'
import Image from "next/image";

import Link from 'next/dist/client/link'
import React from 'react'
import AddToWishlistButton from '@/app/-component/addbtnwishlist';
interface Category {
  _id: string;
  name: string;
}

interface Product {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  category: Category;
}



export default  async function ProductDetails({params}:{params:{id:string}}) {

const { id } = await params
const data = await productDetails(id)
if(!data) return <h1>no product found</h1>
const res = await getrelatedcategory(data.data.category._id)
console.log(res.data);



   

  return (
    <>
<div className='p-6'>
<div className=" container my-10 mx-auto w-[80%] ">
  
  <div className=" md:flex ">
    
    {/* Image */}
 <div className='w-full md:w-1/4'>
     <div className="w-full">
      <img
        src={data.data.imageCover}
        className=" rounded-3xl object-contain"
        
      />
    </div>
 </div>

    {/* Content */}
    <div className="flex flex-col h-50 w-full mt-8 md:w-3/4  justify-center">
      
      <h2 className="text-xl font-semibold text-gray-800">
        {data.data.title}
      </h2>

      <p className="text-gray-600 leading-relaxed hover:line-clamp-3 line-clamp-1">
        {data.data.description}
      </p>

      <span className="text-sm text-gray-500 p-2">
        {data.data.category.name}
      </span>

      <div className="flex items-center justify-between max-w-sm mt-2">
        <p className="text-lg font-semibold text-green-600">
          {data.data.price} EGP
        </p>

        <div className="flex items-center gap-1 text-sm">
          <i className="fa-solid fa-star text-yellow-400"></i>
          <span>{data.data.ratingsAverage}</span>
        </div>
      </div>

               <div className="w-full flex items-center  gap-6">
  <Addbtn id={data.data._id} />
  <AddToWishlistButton  id={data.data._id}/>
</div>
    </div>

  </div>
</div>

<div className="container w-[90%] mx-auto my-10
grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-3"
>
 {res?.data?.map((prod: Product) => (
  <Card
    key={prod._id}
    className="group border-blue-600 h-full overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all"
  >
    <Link href={`/Products/${prod._id}`}>
      
        <div className='w-full md:w-1/4'>
        <div className="w-full">
        <Image
          priority
          width={400}
          height={400}
          src={prod.imageCover}
          alt={prod.title}
          className="w-full object-cover rounded group-hover:scale-105 transition-all"
        />
        </div>
        </div>
      

      <CardHeader>
        <CardDescription className="text-sm text-gray-500 p-3">
          {prod.category.name}
        </CardDescription>
        <CardTitle className="text-base line-clamp-1">
          {prod.title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex justify-between p-3">
          <p className="font-semibold text-green-600">{prod.price} EGP</p>
          <span>
            <i className="fa-solid fa-star text-yellow-300"></i>{" "}
            {prod.ratingsAverage}
          </span>
        </div>
      </CardContent>
    </Link>

    <CardFooter>
      <div className="w-full p-3">
        <Addbtn id={prod._id} />
      </div>
    </CardFooter>
  </Card>
))}
</div>


</div>

    
    
    </>
  )
}
