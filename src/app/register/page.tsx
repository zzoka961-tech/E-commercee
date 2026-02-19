"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation"




export default function Register() {
  const router = useRouter();
const formSchema = z
  .object({
    name: z.string().min(3, "Name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 chars"),
    rePassword: z.string().min(6),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "Must be Egyptian number"),
    // .min(10, "Invalid phone number"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });
  type registerschima =z.infer<typeof formSchema>


  const  form = useForm<registerschima>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      
    },
    resolver: zodResolver(formSchema),
  });
  const {handleSubmit}=form


  function Signup(value :registerschima){
 axios
  .post("https://ecommerce.routemisr.com/api/v1/auth/signup", value)
  .then((res) => {
    if(res.data.message=="success"){
      toast.success("your regester successfully",{
      position: "top-center"
      ,
      duration:3000
    })
    router.push("/login")

    }
    console.log(res);
  }).catch((err)=>{
    
    toast.error(err.response.data.message,{
      position: "top-center"
      ,
      duration:3000
    })
      
   
    
  })

    

    
   
    
  }
  return (
    <>
      <div className="w-[50%] mx-auto my-5">
        <h1 className="text-center font-bold text-2xl text-blue-600">
          form rigister
        </h1>
        <form className="" onSubmit={handleSubmit(Signup)} >
          <FieldGroup>
            <Controller
            
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>name</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="text"
                  />
                  {fieldState.invalid &&fieldState.isTouched&& (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup className="pt-3">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>email</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="email"
                  />
                  {fieldState.invalid && fieldState.isTouched&& (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup className="pt-3">
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Password</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="password"
                  />
                  {fieldState.invalid &&fieldState.isTouched&& (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup className="pt-3">
            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>rePassword</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="password"
                  />
                  {fieldState.invalid &&fieldState.isTouched&& (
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
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="tel"
                  />
                  {fieldState.invalid && fieldState.isTouched&& (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <Button className="mt-3 w-full bg-blue-600">ERER</Button>
        </form>
      </div>
    </>
  );
}
