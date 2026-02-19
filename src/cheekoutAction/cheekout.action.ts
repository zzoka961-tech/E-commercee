"use server";

import { schema } from "@/app/cheekout/[id]/page";
import { getMyToken } from "@/Utilites/getMyToken";
import * as z from "zod";

type FormValues = z.infer<typeof schema>;

export async function cheekpayment(cartid: string, url: string, fomvalues: FormValues) {
  const token = await getMyToken();

  if (!token) throw new Error("your should login first");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartid}?url=${url}`,
    {
      method: "POST",
      headers: {
        token,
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


