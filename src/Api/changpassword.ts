"use server"
import { schema } from "@/app/Changepassworduser/page";
import { getMyToken } from "@/Utilites/getMyToken";
import * as z from "zod";

type FormValuee = z.infer<typeof schema>;

export async function changpassword(formValue: FormValuee) {
  const token = await getMyToken();
  console.log(token);

  if (!token) throw new Error("No token found");

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
    {
      method: "PUT",
      headers: {
        token: String(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currentPassword: formValue.currentPassword,
        password: formValue.password,
        rePassword: formValue.rePassword,
      }),
    }
  );

  const data = await res.json();
  return data;
}
