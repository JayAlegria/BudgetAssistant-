import React, { FC, useEffect } from "react"

interface Props {
    percentage: number,
    remaining: number
}
const ExpenseBar:FC<Props> = ({percentage, remaining}) => {
  return (
    <div className="flex flex-col text-center">
      <div className="w-full h-10 rounded-xl bg-white relative">
        <div className={`h-10 rounded-xl bg-emerald-900 w-[${percentage}%] text-center text-white`}>{`${percentage}%`}</div>
      </div>
      <p className="text-white text-2xl mt-5">Remaining: {remaining}</p>
    </div>
  )
}

export default ExpenseBar
