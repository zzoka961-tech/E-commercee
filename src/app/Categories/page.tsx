"use client";

import { GetAllCategory } from "@/Api/getallCategory";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import Addbtn from "../-component/Addbtn";

export default function Category() {
  const [categories, setCategories] = useState<any[]>([]);

  async function allcategory() {
    const res = await GetAllCategory();
    if (!res) return;
    setCategories(res);
  }

  useEffect(() => {
    allcategory();
  }, []);

  return (
    <div className="container mx-auto my-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.map((prod) => (
        <Card
          key={prod._id}
          className="flex flex-col justify-between border-blue-600 overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition"
        >
         
          <Link href={`/Categories/${prod._id}`}>
            <div className="relative w-full h-[200px] bg-gray-50">
              <img
                src={prod.image}
                alt={prod.name}
                className="object-cover h-[200px] w-full p-4"
              />
            </div>

            <CardHeader className=" relative">
              <CardDescription className="text-sm text-gray-700 text-center apc  ">
                {prod.name}
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>
      ))}
    </div>
  );
}
