import React from "react"
import { signIn } from "next-auth/react"

const SignOption = () => {
  const signInWithProvider = async (provider: string) => {
    await signIn(provider, { callbackUrl: "/dashboard" })
  }
  return (
    <div className="mt-30 text-center">
      <small className="text-small">or login with</small>
      <div className="flex gap-5 mt-5">
        <button onClick={() => signInWithProvider("google")}>
          <img className="w-30 h-30 cursor-pointer" src="/images/google.svg" alt="Google Logo" />
        </button>
        <button onClick={() => signInWithProvider("github")}>
          <img className="w-30 h-30 cursor-pointer" src="/images/github.svg" alt="Github Logo" />
        </button>
      </div>
    </div>
  )
}

export default SignOption
