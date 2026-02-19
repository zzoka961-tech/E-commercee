"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { cheekcashh } from "@/cheekoutAction/cheekcach.action";
import { toast } from "sonner";
import { useContext } from "react";
import { CreatContext } from "@/Context/CreatContext";

export const schema = z.object({
  details: z.string().nonempty("details is required"),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Enter valid Egyptian phone number"),
  city: z.string().nonempty("city is required"),
});

type FormValues = z.infer<typeof schema>;

export default function Zoka() {
  const { id }: { id: string } = useParams();
  const router = useRouter();

  // ✅ نقلنا useContext فوق
  const { Numberofitem, setNumberofitem } = useContext(CreatContext)!;

  const form = useForm<FormValues>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(schema),
  });

 const{ handleSubmit } = form;

  async function handelcheekcash(value: FormValues) {
    const res = await cheekcashh(id, value);

    if (res.status == "success") {
  setNumberofitem(0);
  router.push("/allorders");

  toast.success("The amount has been paid in full", {
    duration: 3000,
    position: "top-center",
  });
}


    console.log(res);
  }

  return (
    <>
      <div className="w-[50%] mx-auto my-5">
        <h1 className="text-center font-bold text-2xl text-blue-600">
          Cheek out
        </h1>

        <form onSubmit={handleSubmit(handelcheekcash)}>
          <FieldGroup className="pt-3">
            <Controller
              name="details"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>details</FieldLabel>
                  <Input {...field} autoComplete="off" type="text" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="pt-3">
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>phone</FieldLabel>
                  <Input {...field} autoComplete="off" type="text" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup className="pt-3">
            <Controller
              name="city"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>city</FieldLabel>
                  <Input {...field} autoComplete="off" type="text" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <Button type="submit" className="mt-3 w-full bg-blue-600">
            pay now!
          </Button>
        </form>
      </div>
    </>
  );
}
