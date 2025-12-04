"use client"
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/16/solid"
import classNames from "classnames"
import React, { FC, InputHTMLAttributes, useState } from "react"

interface InputWrapperProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

const InputWrapper: FC<InputWrapperProps> = ({ label, error, ...props }) => {
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const handleShowPassword = () => {
    setShowPassword((prev) => !prev)
  }
  return (
    <div className="mb-5 w-full">
      <p className="font-medium">{label}</p>
      <div className="relative">
        <input
          className={classNames(
            "focus:border focus:border-emerald-600 border bg-emerald-100 p-5 w-full rounded-full",
            error ? "border-red-500" : "border-transparent"
          )}
          {...props}
          type={props.type === "password" ? (showPassword ? "text" : "password") : props.type}
        />
        {props.type === "password" && (
          <div className="absolute right-5 top-[26%]">
            <button onClick={handleShowPassword}>
              {!showPassword ? <EyeIcon className="h-10 w-auto" /> : <EyeSlashIcon className="h-10 w-auto" />}
            </button>
          </div>
        )}
      </div>
      <small className="text-xl ml-4 text-red-500">{error}</small>
    </div>
  )
}

export default InputWrapper
