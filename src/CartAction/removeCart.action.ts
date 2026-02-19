"use server"
import { getMyToken } from "@/Utilites/getMyToken";

export async function removeCart(id:string){
 let token=await getMyToken()
 if(!token)throw new Error("no token found")
    let res= await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
method:"DELETE",
headers:{
    token,
       "Content-Type": "application/json",
}})
let payload= await res.json()
return payload
}