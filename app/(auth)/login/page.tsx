"use client"
import InputWrapper from "@/components/auth/InputWrapper"
import Button from "@/components/buttons/Button"
import PageWrapper from "@/components/layout/PageWrapper"
import { loginSchema } from "@/util/schema"
import { yupResolver } from "@hookform/resolvers/yup"
import Link from "next/link"
import React, { useEffect } from "react"
import { useForm } from "react-hook-form"
import { getSession, signIn, useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import SignOption from "@/components/auth/SignOption"
import PageContentWrapper from "@/components/layout/PageContentWrapper"

const page = () => {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  })

  const onSubmit = async (data: any) => {
    const res = await signIn("emailLogin", {
      redirect: false,
      email: data.email,
      password: data.password,
      callbackUrl: "/dashboard",
    })

    if (res?.ok) {
      router.push("/dashboard")
    } else {
      toast.error("Incorrect username or password", { toastId: "loginErr" })
    }
  }

  return (
    <PageWrapper
      isAuthPage
      backgroundColor="bg-emerald-400"
      header={<h1 className="text-[4rem] text-emerald-900 font-medium">Login</h1>}
    >
      <PageContentWrapper>
        <div className="flex items-center justify-center flex-col h-full pt-20">
          <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-center">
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
            <div className="w-[30rem] text-center mt-10">
              <Button text="Log In" type="submit" backgroundColor="bg-emerald-500 mb-5" />
              <Link href="/account-recovery" className="underline">
                Forgot Password?
              </Link>
            </div>
          </form>
          <SignOption />
          <div className="mt-20">
            <p>
              Don't have an account?{" "}
              <Link className="uderline text-blue-500" href={"/signup"}>
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </PageContentWrapper>
    </PageWrapper>
  )
}

export default page
