import { allorders } from "@/Api/getAllorder";
import { Order } from "@/Types/order";
import Image from "next/image";

export default async function Allorders() {
  const res = await allorders();

  const orders: Order[] = res.data;

  return (
    <div className="container mx-auto px-4 my-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {orders.map((order: Order) => (
          <div
            key={order._id}
            className="border rounded-2xl shadow-md p-4 hover:shadow-xl transition border-blue-600"
          >
            {/* Image */}
            <div className="w-full h-48 mb-4">
              <Image
                width={522}
                height={522}
                src={order.cartItems[0]?.product.imageCover}
                alt={order.user.name}
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            {/* Info */}
            <div className="space-y-2">
              <p className="font-bold text-lg">{order.user.name}</p>
              <p className="text-gray-500 text-sm">{order.user.email}</p>

              <div className="pt-2 border-t">
                <p className="font-semibold text-green-600">
                  Total: {order.totalOrderPrice} EGP
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
