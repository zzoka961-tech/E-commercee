import React from "react";
import { GetAllproducts } from "@/Api/GetAllproducts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import Addbtn from "../Addbtn";
import AddToWishlistButton from "../addbtnwishlist";

interface Product {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  category: {
    name: string;
  };
}

export default async function AllproductHome() {
  const data = await GetAllproducts();

 
  

  return (
    <div
      className="container w-[80%] mx-auto my-10
      grid grid-cols-1 p-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {data?.map((prod:Product) => (
        <Card
          key={prod._id}
          className="group border-blue-600 h-full overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all"
        >
          {/* Image */}
          <Link href={`/Products/${prod._id}`}>
            <div className="relative">
              <Image
                priority
                width={400}
                height={400}
                src={prod.imageCover}
                alt={prod.title}
                className="w-full object-cover rounded group-hover:scale-105 transition-all"
              />
            </div>

            <CardHeader>
              <CardDescription className="text-sm text-gray-500">
                {prod.category.name}
              </CardDescription>
              <CardTitle className="text-base line-clamp-1">
                {prod.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex justify-between">
                <p className="font-semibold text-green-600">
                  {prod.price} EGP
                </p>
                <span>
                  <i className="fa-solid fa-star text-yellow-300"></i>{" "}
                  {prod.ratingsAverage}
                </span>
              </div>
            </CardContent>
          </Link>

          <CardFooter>
                    <div className="w-full flex items-center justify-between gap-3">
  <Addbtn id={prod._id} />
  <AddToWishlistButton  id={prod._id}/>
</div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
