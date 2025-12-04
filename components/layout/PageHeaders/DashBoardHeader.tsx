import ExpenseBar from "@/components/Dashboard/ExpenseBar"
import { MonthSelector } from "@/components/Dashboard/MonthSelector"
import { useAppSelector } from "@/store"
import { ArrowTrendingDownIcon, ArrowTrendingUpIcon } from "@heroicons/react/16/solid"
import { useSession } from "next-auth/react"
import React, { useEffect, useState } from "react"

function DashBoardHeader() {
  const [percentage, setPercentage] = useState<number>(0)
  const [remaining, setRemaining] = useState<number>(0)
  const { data: session } = useSession()
  const { info } = useAppSelector((state) => state.user)

  useEffect(() => {
    if (info) {
      if(info.income < info.expenses || info.income === 0) {
        setPercentage(100)
      } else {
        setPercentage((info.expenses / info.income) * 100)
      }
      setRemaining(info.income - info.expenses)
    }
  }, [info])

  return (
    <>
      <div className="mb-10">
        <h1 className="text-5xl font-bold">Hi, Welcome Back</h1>
        <p className="font-medium">{info?.name}</p>
      </div>

      <div className="mb-15">
        <MonthSelector />
      </div>

      <div className="w-[45rem] m-auto">
        <div className="flex justify-center mt-10 gap-10 mb-10">````
          <div className="text-center">
            <div className="flex">
              <ArrowTrendingDownIcon className="h-10 w-10" />
              <span className="font-medium ml-3">Income</span>
            </div>
            <p className="text-4xl text-white font-bold">{info?.income}</p>
          </div>
          <div className="w-[1px] bg-white"></div>
          <div className="text-center">
            <div className="flex">
              <ArrowTrendingUpIcon className="h-10 w-10" />
              <span className="font-medium ml-3">Expense</span>
            </div>
            <p className="text-4xl text-rose-600 font-bold">{`-${info?.expenses}`}</p>
          </div>
        </div>
        <ExpenseBar percentage={percentage} remaining={remaining}/>
      </div>
    </>
  )
}

export default DashBoardHeader
