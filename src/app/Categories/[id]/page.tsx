
import { categoryDetails } from "@/Api/categorydetails";
import { productDetails } from "@/Api/ProductDetailsApi";
import Addbtn from "@/app/-component/Addbtn";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getrelatedcategory } from "@/productCategoryachion/relatedproduct.action";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default async function CategoriesDetails({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const res = await categoryDetails(id);
  console.log(res);
  
  
  
 



  return (
    <>
 
 <div className='w-full md:w-1/4'>
     <div className="w-full">
      <img
        src={res.data.image}
        className=" rounded-3xl object-contain"
        
      />
    </div>
    <h1 className="text-2xl font-bold">{res.data.name}</h1>
 </div>


    
    </>
   
  );
}
