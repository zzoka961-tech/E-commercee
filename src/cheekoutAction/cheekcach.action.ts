"use server";

import { schema } from "@/app/cheekout/[id]/page";
import { getMyToken } from "@/Utilites/getMyToken";
import * as z from "zod";

type FormValues = z.infer<typeof schema>;

export async function cheekcashh(
  cartid: string,
  fomvalues: FormValues
) {
  const token = await getMyToken();

  if (!token) throw new Error("you should login first");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/${cartid}`,
    {
      method: "POST",
      headers: {
        token: String(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shippingAddress: fomvalues,
      }),
    }
  );

  const payload = await res.json();
  return payload;
}
