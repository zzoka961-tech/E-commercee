"use client"
import { Button } from '@/components/ui/button'
import { addtowish } from '@/wishlist.action/addtowish.action'
import React from 'react'
import { toast } from 'sonner'

export default function AddToWishlistButton ({id}:{id:string}) {
    async function addwishlist(id:string){
      let data = await addtowish(id)
      console.log("WISHLIST DATA =>", data)
      if(data.status=="success"){
        toast.success(data.message,
            {
                duration:3000,
                position:"top-center"
            }
        )
      }else{
        toast.error("failed to add product to wishlist",
            {
                duration:3000,
                position:"top-center"
            })
      }
    }
  return (
   <i onClick={()=>addwishlist(id)} className="fa-solid text-3xl fa-heart hover:text-red-600 p-5 "></i>
  )
}

