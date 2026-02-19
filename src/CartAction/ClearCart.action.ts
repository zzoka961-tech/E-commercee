"use server"

import { getMyToken } from "@/Utilites/getMyToken";

export async function clearcart(){
   let token= await getMyToken()
if(!token)throw new Error("error")
let res=await fetch("https://ecommerce.routemisr.com/api/v1/cart",{
    method:"DELETE",
    headers:{
        token,
        "Content-Type": "application/json",
    }
})
let payload=await res.json()
return payload }
