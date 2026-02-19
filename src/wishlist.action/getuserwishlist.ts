
"use server"
import { getMyToken } from "@/Utilites/getMyToken";

  export async function getuserwishlist() {
   const token = await getMyToken()
   if(!token) throw new Error("error")
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      headers: {
        token: String(token),
         "Content-Type": "application/json",
      }
    })
    const payload = await res.json()
    return payload
   
  
}