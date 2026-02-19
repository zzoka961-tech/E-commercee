export async function allorders() {
 

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders`,
    {
      method: "GET",
    }
  );

  const data = await res.json();
  console.log(data);

  return data;
}
