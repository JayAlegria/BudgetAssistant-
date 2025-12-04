import React, { FC } from "react"
import styles from "./button.module.scss"
import classNames from "classnames"
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string
  backgroundColor?: string
  color?: string
  onClick?: () => void
}

const Button: FC<ButtonProps> = ({ text, backgroundColor, color, onClick, ...props }) => {
  return (
    <button
      onClick={onClick}
      className={classNames(
        styles["button"],
        backgroundColor ? backgroundColor : "bg-emerald-200",
        color ? color : "text-emerald-900 text-medium"
      )}
      {...props}
    >
      {text}
    </button>
  )
}

export default Button
