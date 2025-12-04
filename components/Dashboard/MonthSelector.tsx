import { ArrowLeftCircleIcon, ChevronDoubleLeftIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/16/solid"
import React from "react"

export const MonthSelector = () => {
  return (
    <div className="flex justify-between">
      <button className="">
        <ChevronLeftIcon className="h-10 w-10" />
      </button>
      <p className="font-medium">October 2025</p>
      <button className="">
         <ChevronRightIcon className="h-10 w-10" />
      </button>
    </div>
  )
}
