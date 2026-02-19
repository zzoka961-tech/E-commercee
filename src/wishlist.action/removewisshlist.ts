"use server"

import { getMyToken } from "@/Utilites/getMyToken";

export async function removeWishlist(id:string) {
  const token = await getMyToken();

  if (!token) throw new Error("No token found");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,
    {
      method: "DELETE",
      headers: {
        token: String(token),
        "Content-Type": "application/json",
      },
    }
  );

  const payload = await res.json();

 

  return payload;
}
