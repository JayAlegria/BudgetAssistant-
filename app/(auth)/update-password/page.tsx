"use client"
import InputWrapper from "@/components/auth/InputWrapper"
import Button from "@/components/buttons/Button"
import PageContentWrapper from "@/components/layout/PageContentWrapper"
import PageWrapper from "@/components/layout/PageWrapper"
import { auth } from "@/util/auth/firebase"
import { passwordSchema } from "@/util/schema"
import { confirmPasswordReset, verifyPasswordResetCode } from "@firebase/auth"
import { yupResolver } from "@hookform/resolvers/yup"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import React from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

const page = () => {
  const searchParams = useSearchParams()
  const oobCode = searchParams.get("oobCode")
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm({
    resolver: yupResolver(passwordSchema),
  })

  const onSubmit = async (data: any) => {
    if (!oobCode) return toast.error("Invalid or missing code")
    try {
      await verifyPasswordResetCode(auth, oobCode)
      await confirmPasswordReset(auth, oobCode, data.password)
      toast.success("Password updated successfully! Please log in.")
      router.push("/login")
    } catch (error: any) {
      if (error.code === "auth/invalid-action-code") {
        toast.error("Password reset link expired")
      } else {
        toast.error("Failed to update password.")
      }
    }
  }
  return (
    <PageWrapper
      isAuthPage
      backgroundColor="bg-emerald-400"
      header={<h1 className="text-[4rem] text-emerald-900 font-medium">Update Password</h1>}
    >
      <PageContentWrapper>
        <div className="flex items-center justify-center flex-col h-full pt-20">
          <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-center">
            <InputWrapper
              {...register("password")}
              label="Password"
              type="password"
              placeholder="password"
              error={errors.password?.message}
            />
            <InputWrapper
              {...register("confirmPassword")}
              label="Confirm Password"
              type="password"
              placeholder="password"
              error={errors.confirmPassword?.message}
            />
            <div className="w-[30rem] text-center mt-10">
              <Button
                type="submit"
                text={isLoading ? "Updating..." : "Update password"}
                backgroundColor="bg-emerald-500 mb-5"
              />
            </div>
          </form>
          <div className="mt-20">
            <p>
              Back to{" "}
              <Link className="uderline text-blue-500" href={"/login"}>
                Login
              </Link>
            </p>
          </div>
        </div>
      </PageContentWrapper>
    </PageWrapper>
  )
}

export default page
