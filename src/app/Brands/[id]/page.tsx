import { brandDetails,  } from "@/Api/branddetails";
import Addbtn from "@/app/-component/Addbtn";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/dist/client/link";
import Image from "next/image";

export default async function BrandDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const brand = await brandDetails(id);
  console.log(brand);
  

  return (
    <>
 <div className="container my-10 mx-auto w-full">
  <div className="flex flex-col md:flex-row items-center justify-center gap-6 ">
    
    {/* Image */}
    <div className="w-full md:w-1/4 flex justify-center">
      <img
        src={brand.data.image}
        className="rounded-3xl object-contain border border-blue-600 p-2"
      />
    </div>

    {/* Content */}
    <div className="flex flex-col items-center justify-center">
      <span className="text-2xl font-bold text-gray-500">
        {brand.data.name}
      </span>

      <span className="text-2xl font-bold text-gray-500">
        <span className="text-blue-600">createdAt:</span>{" "}
        {new Date(brand.data.createdAt).toLocaleDateString()}
      </span>
    </div>

  </div>
</div>









</>
  );
}
