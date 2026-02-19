
"use client"
import { AddtoCart } from '@/CartAction/AddToCart.Action'
import { Button } from '@/components/ui/button'
import { CreatContext } from '@/Context/CreatContext'




import React, { useContext } from 'react'
import { toast } from 'sonner'
import { createContext } from 'vm'

export default function Addbtn({id}:{id:string}) {
  const {Numberofitem,setNumberofitem}=useContext( CreatContext)!
  async function addprodactcart(id:string){
  let res=await  AddtoCart(id)
  console.log(res);
  if(res.status=="success"){
    toast.success(res.message,{
      duration:3000,
      position:"top-center"
    })
    setNumberofitem(Numberofitem+1)
  }else{
    toast.error("You can't add product to cart now"
,{
      duration:3000,
      position:"top-center"
    })
  }
  

  }
  return (
    <div> <Button onClick={()=>addprodactcart(id)} className="bg-blue-600 w-full h-12 text-white rounded-md py-4 hover:bg-green-700 hover:italic transition-all">
              Add to cart
            </Button></div>
  )
}
