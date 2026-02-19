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
import { product } from "@/Types/product.type";
import Addbtn from "../-component/Addbtn";
import AddToWishlistButton from "../-component/addbtnwishlist";


export default async function Products() {
  const data = await GetAllproducts();

  
  

  return (
    <div
      className="container mx-auto my-10
      grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {data?.map((prod:product) => ( 
        <Card
          key={prod._id}
          className="group border-blue-600 h-full overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all"
        >
          {/* Image */}
          <Link href={`/Products/${prod._id}`}>
            <div className="relative">
              <Image
              width={200}
              height={200}
                src={prod.imageCover}
                alt={prod.title}
                className=" w-full object-cover rounded group-hover:scale-105 transition-transform"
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
                <p className="font-semibold text-green-600">{prod.price} EGP</p>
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
