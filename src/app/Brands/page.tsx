import { GetAllprands } from "@/Api/getallprands";
import { Brand } from "@/Types/brand";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";

export default async function Brands() {
  const allprands: Brand[] = await GetAllprands();

  return (
    <div
      className="container mx-auto my-10
      grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {allprands.map((brand: Brand) => (
        <Card
          key={brand._id}
          className="group border-blue-600 h-full overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all"
        >
          <Link href={`/Brands/${brand._id}`}>
            <div className="relative">
              <Image
                width={200}
                height={200}
                src={brand.image}
                alt={brand.name}
                className="w-full object-cover rounded group-hover:scale-105 transition-transform"
              />
            </div>

            <CardHeader>
              <CardTitle className="text-base line-clamp-1">
                {brand.name}
              </CardTitle>
            </CardHeader>
          </Link>
        </Card>
      ))}
    </div>
  );
}
