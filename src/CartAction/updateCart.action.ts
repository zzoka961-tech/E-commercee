import { getMyToken } from "@/Utilites/getMyToken"

export async function updateCart(id: string, count: number) {
  let token = await getMyToken()

  if (!token) {
    throw new Error("Token is missing")
  }

  let res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "PUT",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      count,
    }),
  })

  // ✅ التعديل هنا
  if (!res.ok) {
    const text = await res.text()
    console.log("Server returned:", text)
    throw new Error("Failed request")
  }

  let payload = await res.json()
  return payload
}
