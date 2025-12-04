import classNames from "classnames"
import React, { FC, ReactNode } from "react"

interface PageWrapperProps {
  children: ReactNode
  backgroundColor?: string
  header?: ReactNode
  isAuthPage?: boolean
}

const PageWrapper: FC<PageWrapperProps> = ({ children, backgroundColor, header, isAuthPage }) => {
  return (
    <div className={`h-screen page-wrapper ${backgroundColor ? backgroundColor : "bg-white"}`}>
      <div className={classNames("min-h-[15vh] p-10", {"flex text-center items-center justify-center" : isAuthPage})}>{header}</div>
      {children}
    </div>
  )
}

export default PageWrapper
