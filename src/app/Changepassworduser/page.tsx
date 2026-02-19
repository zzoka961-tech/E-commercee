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
import { useRouter } from "next/navigation";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { changpassword } from "@/Api/changpassword";
import { toast } from "sonner";

export const schema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Current password is required"),
    password: z
      .string()
      .min(6, "New password must be at least 6 characters"),
    rePassword: z
      .string()
      .min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

type FormValuee = z.infer<typeof schema>;

export default function ChangePassworduser() {
  const router = useRouter();

  const form = useForm<FormValuee>({
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
  });

  const { handleSubmit } = form;

  async function handleChangePassword(values: FormValuee) {
    

  const res=await  changpassword(values)
  console.log(res);
  if(res.message=="success"){
    toast.success("Password changed successfully.",{
        duration:3000,
        position:"top-center"
    })
    }else{
        toast.error(res.message,{
             duration:3000,
        position:"top-center"

        })
  }
  
  }

  return (
    <div className="w-[50%] mx-auto my-5">
      <h1 className="text-center font-bold text-2xl text-blue-600">
        Change Password
      </h1>

      <form onSubmit={handleSubmit(handleChangePassword)}>
        {/* Current Password */}
        <FieldGroup className="pt-3">
          <Controller
            name="currentPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Current Password</FieldLabel>
                <Input {...field} type="password" autoComplete="off" />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        {/* New Password */}
        <FieldGroup className="pt-3">
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>New Password</FieldLabel>
                <Input {...field} type="password" autoComplete="off" />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        {/* Confirm Password */}
        <FieldGroup className="pt-3">
          <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Confirm Password</FieldLabel>
                <Input {...field} type="password" autoComplete="off" />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <Button type="submit" className="mt-3 w-full bg-blue-600">
          Change Password Now
        </Button>
      </form>
    </div>
  );
}
