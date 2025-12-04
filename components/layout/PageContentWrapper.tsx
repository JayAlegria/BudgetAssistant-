import React, { FC, ReactNode } from 'react'

interface PageContentWrapperProps {
    children?: ReactNode
}
const PageContentWrapper:FC<PageContentWrapperProps> = ({children}) => {
  return (
    <div className='rounded-tl-[5rem] rounded-tr-[5rem] bg-emerald-50 p-[5rem] min-h-[85vh] page-content-wrapper'>{children}</div>
  )
}

export default PageContentWrapper