export async function getrelatedcategory(catgid:string){
    const res=await fetch (`https://ecommerce.routemisr.com/api/v1/products?category[in]=${catgid}`)
    const payload=await res.json()
    return payload

}