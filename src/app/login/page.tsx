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

import { toast } from "sonner";
import { useRouter } from "next/navigation"
import {signIn}from"next-auth/react"




export default function Login() {z
  const router = useRouter();
const formSchema = z
  .object({
   
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 chars"),

    
  })

  type registerschima =z.infer<typeof formSchema>


const form = useForm<registerschima>({
    defaultValues: {
     
      email: "",
      password: "",
      
      
      
    },
    resolver: zodResolver(formSchema),
  });
  const{handleSubmit}=form


     async function Signup(value :registerschima){
     const res=await signIn("credentials",{
      email:value.email,
      password:value.password,
      redirect:false,
      callbackUrl:"/"
     })
     console.log(res);
     if(res?.ok){
       toast.success("your regester successfully",{
      position: "top-center"
      ,
      duration:3000 })
      // window.location.href="/"
      router.push("/");

     }else{
       toast.error(res?.error,{
      position: "top-center"
      ,
      duration:3000
    })

     }
     




//  axios
//   .post("https://ecommerce.routemisr.com/api/v1/auth/signin", value)
//   .then((res) => {
//     if(res.data.message=="success"){
//       toast.success("your regester successfully",{
//       position: "top-center"
//       ,
//       duration:3000
//     })
//     router.push("/")

//     }
//     console.log(res);
//   }).catch((err)=>{
    
//     toast.error(err.response.data.message,{
//       position: "top-center"
//       ,
//       duration:3000
//     })
      
   
    
  // })

    

    
   
    
  }
  return (
    <>
      <div className="w-[50%] mx-auto my-5">
        <h1 className="text-center font-bold text-2xl text-blue-600">
          form login
        </h1>
        <form className="" onSubmit={handleSubmit(Signup)} >
        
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
         
          <Button className="mt-3 w-full bg-blue-600">login</Button>
        </form>
      </div>
    </>
  );
}
