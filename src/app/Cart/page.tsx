"use client";

import { getusercart } from "@/CartAction/GetUserCart.action";
import { useContext, useEffect, useState } from "react";
import { removeCart } from "@/CartAction/removeCart.action";
import { toast } from "sonner";
import { updateCart } from "@/CartAction/updateCart.action";
import { Button } from "@/components/ui/button";
import { clearcart } from "@/CartAction/ClearCart.action";
import { CreatContext } from "@/Context/CreatContext";
import Image from "next/image";
import Link from "next/dist/client/link";
import { allorders } from "@/Api/getAllorder";

interface Product {
  _id: string;
  title: string;
  imageCover: string;
}

interface CartItem {
  product: Product;
  count: number;
  price: number;
}

export default function Cart() {
  const [product, setproduct] = useState<CartItem[]>([]);
  const [disableflage, setdisableflage] = useState<boolean>(false);
  const [updateloading, setupdateloading] = useState<boolean>(false);
  const [currentid, setcurrentid] = useState<string>("");
  const [disableubdate, setdisableubdate] = useState<boolean>(false);
  const [totalprice, settotalprice] = useState<number>(0);
  const [cartid,setcartid] = useState<string>("");

  const { Numberofitem, setNumberofitem } = useContext(CreatContext)!;

  async function getuserallcart() {
    const res = await getusercart();
    setcartid(res.cartId)
   
    if (res.status == "success") {
      setproduct(res.data.products);
      settotalprice(res.data.totalCartPrice);
    }
   
    
  }

  async function removefromcart(id: string) {
    setdisableflage(true);
    setdisableubdate(true);
    

    const res = await removeCart(id);

    if (res.status == "success") {
      toast.success("product is removed successfully", {
        duration: 3000,
        position: "top-center",
      });
     getuserallcart()
    
     settotalprice(res.data.totalCartPrice);

      setproduct(res.data.products);

      let sum = 0;
      res.data.products.forEach((product: CartItem) => {
        sum += product.count;
      });
      setNumberofitem(sum);
    } else {
      toast.error("error in removing product", {
        duration: 3000,
        position: "top-center",
      });
    }

    setdisableflage(false);
    setdisableubdate(false);
  }

  async function updatecartaction(id: string, count: number, sign: string) {
    setcurrentid(id);
    setupdateloading(true);
    setdisableubdate(true);
    setdisableflage(true);

    const res = await updateCart(id, count);

    if (res.status == "success") {
      setproduct(res.data.products);
      toast.success("cart updated successfully", {
        duration: 3000,
        position: "top-center",
      });
      getuserallcart()
    } else {
      toast.error("error updating cart", {
        duration: 3000,
        position: "top-center",
      });
    }

    setupdateloading(false);
    setdisableubdate(false);
    setdisableflage(false);

    if (sign == "+") {
      setNumberofitem(Numberofitem + 1);
    } else if (sign == "-") {
      setNumberofitem(Numberofitem - 1);
    }
  }

  async function clearallcart() {
    const res = await clearcart();
    if (res.message == "success") {
      toast.success("cart cleard successfully", {
        duration: 3000,
        position: "top-center",
      });
      setproduct([]);
      setNumberofitem(0);
       settotalprice(0);
    }
  }

  useEffect(() => {
    getuserallcart();
  }, []);

  return (
    <div className="w-full sm:w-[95%] md:w-[85%] lg:w-[75%] xl:w-[70%] mx-auto px-2">
      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-2xl border border-blue-600 border-default mt-4">
        <Button
          onClick={() => clearallcart()}
          className="bg-red-600 m-4 block ms-auto hover:bg-blue-600"
        >
          clear cart
        </Button>             
         <h2 className="text-center text-blue-600 text-xl font-bold"> total price: {totalprice} EGP</h2>

        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
            <tr>
              <th className="px-16 py-3">
                <span className="sr-only">Image</span>
              </th>
              <th className="px-6 py-3 font-medium">Product</th>
              <th className="px-6 py-3 font-medium">Qty</th>
              <th className="px-6 py-3 font-medium">Price</th>
              <th className="px-6 py-3 font-medium">Action</th>
            </tr>
          </thead>


          <tbody>
            {product.map((prod) => (
              <tr
                key={prod.product._id}
                className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
              >
                <td className="p-4">
                  <Image
                    src={prod.product.imageCover}
                    width={96}
                    height={96}
                    className="w-16 md:w-24 max-w-full max-h-full"
                    alt={prod.product.title}
                  />
                </td>

                <td className="px-6 py-4 font-semibold text-heading">
                  {prod.product.title}
                </td>

                <td className="px-6 py-4">
                  <div className="relative flex items-center">
                    <button
                      disabled={disableubdate}
                      onClick={() =>
                        updatecartaction(prod.product._id, prod.count - 1, "-")
                      }
                      type="button"
                      className="disabled:bg-blue-600 hover:border-blue-600 flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium rounded-full h-6 w-6"
                    >
                      -
                    </button>

                    {currentid == prod.product._id && updateloading ? (
                      <i className="animate-spin rounded-full h-4 w-4 border-b-3 border-blue-600"></i>
                    ) : (
                      <span className="m-2">{prod.count}</span>
                    )}

                    <button
                      disabled={disableubdate}
                      onClick={() =>
                        updatecartaction(prod.product._id, prod.count + 1, "+")
                      }
                      type="button"
                      className="disabled:bg-blue-600 hover:border-blue-600 flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium rounded-full h-6 w-6"
                    >
                      +
                    </button>
                  </div>
                </td>

                <td className="px-6 py-4 font-semibold text-heading">
                  {prod.price * prod.count} EGP
                </td>

                <td className="px-6 py-4">
                  <button
                    disabled={disableflage}
                    onClick={() => removefromcart(prod.product._id)}
                    className="disabled:opacity-50 hover:text-red-600 transition-all font-medium text-fg-danger hover:underline cursor-pointer border p-2 rounded border-red-600"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between"><Button className="bg-blue-600 m-4 block ms-auto hover:bg-blue-700"><Link href={`/cheekout/${cartid}`}>Checkout</Link></Button>
        <Button className="bg-blue-600 m-4  hover:bg-blue-700"><Link href={`/Zoka/${cartid}`}>ChecCash</Link></Button></div>
       
      </div>
    </div>
  );
}
