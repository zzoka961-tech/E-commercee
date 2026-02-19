
"use server"
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";



 export async function getMyToken(){
const decodetoken= ( await cookies()).get("next-auth.session-token")?.value|| 
( await cookies()).get("__secure-next-auth.session-token")?.value
if(!decodetoken)return null

 const token = await decode({token:decodetoken,secret:process.env.AUTH_SECRET!})
 console.log(token?.token);
 
return token?.token
}