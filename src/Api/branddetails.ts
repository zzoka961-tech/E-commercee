import { constants } from "node:crypto"

 export  async function brandDetails(id:string){
 
  


      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`)
    const data = await res.json()
   
    
    return data
}
