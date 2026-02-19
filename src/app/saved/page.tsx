"use client";

import { getuserwishlist } from "@/wishlist.action/getuserwishlist";
import { removeWishlist } from "@/wishlist.action/removewisshlist";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface WishlistItem {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
}

export default function Saved() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
    const [disableflage, setdisableflage] = useState<boolean>(false);

async function user() {
  const data = await getuserwishlist();
  console.log(data);

  setWishlist(data?.data || []);
}

async function removeproductfromwishlist(id:string){
   setdisableflage(true);

 const  res=await removeWishlist(id)

 console.log(res);
 if(res.status=="success"){
   await user();
   setdisableflage(false);
 }
 
 
}

useEffect(() => {
  user();
}, []);


  return (
    <>
      <div className="w-[80%] mx-auto">
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-blue-600 rounded-3xl mt-3">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
              <tr>
                <th className="px-16 py-3">Image</th>
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {wishlist.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-6">
                    No items in wishlist
                  </td>
                </tr>
              ) : (
                wishlist.map((item) => (
                  <tr key={item._id}
                    
                    className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                  >
                    <td className="p-4">
                      <Image
                      width={200}
                      height={200}
                        src={item.imageCover}
                        className="w-16 md:w-24 max-w-full max-h-full rounded"
                        alt={item.title}
                      />
                    </td>

                    <td className="px-6 py-4 font-semibold text-heading">
                      {item.title}
                    </td>

                    <td className="px-6 py-4 font-semibold text-heading">
                      {item.price} EGP
                    </td>

                    <td className="px-6 py-4">
                      <button  disabled={disableflage} onClick={()=>removeproductfromwishlist(item._id)} className="disabled:opacity-50 hover:text-red-600 transition-all font-medium text-fg-danger hover:underline cursor-pointer border p-2 rounded border-red-600">
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
