
"use server"
import { getMyToken } from "@/Utilites/getMyToken";

export async function addtowish(id: string) {
  const token = await getMyToken();
 

  if (!token) throw new Error("No token found");

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
    method: "POST",
    headers: {
      token: String(token),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: id,
    }),
  });

  const payload = await res.json();



  return payload;
}
