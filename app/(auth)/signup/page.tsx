"use client"
import InputWrapper from "@/components/auth/InputWrapper"
import SignOption from "@/components/auth/SignOption"
import Button from "@/components/buttons/Button"
import PageContentWrapper from "@/components/layout/PageContentWrapper"
import PageWrapper from "@/components/layout/PageWrapper"
import { signUpSchema } from "@/util/schema"
import { TSignUp } from "@/util/types/authTypes"
import { yupResolver } from "@hookform/resolvers/yup"
import { signIn } from "next-auth/react"
import Link from "next/link"
import React from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

const page = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signUpSchema),
  })

  const onSubmit = async (userData: TSignUp) => {
    try {
      const res = await fetch("/api/register", { method: "POST", body: JSON.stringify(userData) })
      const data = await res.json()

      if (data.success) {
        await fetch("/api/user", {method: "POST", body: JSON.stringify(data.user)})
        await signIn("emailLogin", {
          email: userData.email,
          password: userData.password,
          redirect: true,
          callbackUrl: "/dashboard",
        })
      }

      if (!data.success) {
        throw new Error(data.error)
      }
    } catch (error: any) {
      console.log(error.message)
      if (error.message.includes("auth/email-already-in-use")) {
        toast.error("Email already in use", { toastId: "signupErr" })
      } else {
        toast.error("There's problem creating your account", { toastId: "signupErr" })
      }
    }
  }

  return (
    <PageWrapper
      isAuthPage
      backgroundColor="bg-emerald-400"
      header={<h1 className="text-[4rem] text-emerald-900 font-medium">Create Account</h1>}
    >
      <PageContentWrapper>
        <div className="flex items-center justify-center flex-col h-full pt-20">
          <form onSubmit={handleSubmit(onSubmit)} className="w-full flex items-center flex-col">
            <InputWrapper
              {...register("name")}
              error={errors.name?.message}
              label="Name"
              type="text"
              placeholder="Jhon Doe"
            />
            <InputWrapper
              {...register("email")}
              error={errors.email?.message}
              label="Email"
              type="email"
              placeholder="example@gmail.com"
            />
            <InputWrapper
              {...register("password")}
              error={errors.password?.message}
              label="Password"
              type="password"
              placeholder="password"
            />
            <InputWrapper
              {...register("confirmPassword")}
              error={errors.confirmPassword?.message}
              label="Confirm Password"
              type="password"
              placeholder="password"
            />
            <div className="w-[30rem] text-center">
              <Button type="submit" text="Sign Up" backgroundColor="bg-emerald-500 mb-5 mt-10" />
              <Link href="/login" className="underline">
                Already have account
              </Link>
            </div>
          </form>
          <SignOption />
        </div>
      </PageContentWrapper>
    </PageWrapper>
  )
}

export default page
