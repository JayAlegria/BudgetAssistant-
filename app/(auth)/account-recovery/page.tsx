"use client"
import InputWrapper from "@/components/auth/InputWrapper"
import Button from "@/components/buttons/Button"
import PageContentWrapper from "@/components/layout/PageContentWrapper"
import PageWrapper from "@/components/layout/PageWrapper"
import { auth } from "@/util/auth/firebase"
import { sendPasswordResetEmail } from "firebase/auth"
import Link from "next/link"
import { useRouter } from "next/navigation"
import React, { useState } from "react"
import { toast } from "react-toastify"

const page = () => {
  const [email, setEmail] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  const handlePasswordReset = async (email: string) => {
    try {
      setLoading(true)
      await sendPasswordResetEmail(auth, email)
      toast.success("Password reset sent! Check your email")
    } catch (error: any) {
      if (error.code === "auth/user-not-found") {
        toast.error("No user found with this email")
      } else {
        toast.error("There was a problem reseting your account")
      }
    } finally {
      setLoading(false)
    }
  }
  return (
    <PageWrapper
      isAuthPage
      backgroundColor="bg-emerald-400"
      header={<h1 className="text-[4rem] text-emerald-900 font-medium">Reset Password</h1>}
    >
      <PageContentWrapper>
        <div className="flex items-center justify-center flex-col h-full pt-20">
          <InputWrapper
            name="email"
            label="Email"
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="w-[30rem] text-center mt-10">
            <Button
              onClick={() => handlePasswordReset(email)}
              text={loading ? "Sending" : "Reset password"}
              backgroundColor="bg-emerald-500 mb-5"
            />
          </div>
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
