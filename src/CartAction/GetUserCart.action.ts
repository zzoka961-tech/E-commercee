"use server"
import { getMyToken } from "@/Utilites/getMyToken";

export async function getusercart() {
try{
    let token = await getMyToken();
  if (!token) throw new Error("ereor");
  let res =await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "GET",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  })
  let payload=await res.json()
  return payload
}catch(error){
  return error
}

}
