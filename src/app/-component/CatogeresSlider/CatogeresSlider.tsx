

import CategoresSwiber from '../CategoresSwiber/CategoresSwiber';

export default async function CatogeresSlider() {

      let res= await fetch("https://ecommerce.routemisr.com/api/v1/categories")
   let {data} = await res.json()

 
 
   
  return (
   <>
   <CategoresSwiber categores={data}/>

   
   
   </>
  )
}
