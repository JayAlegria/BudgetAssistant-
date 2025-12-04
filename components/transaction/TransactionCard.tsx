import { TTransaction } from "@/util/types/response/transaction"
import { ShoppingCartIcon } from "@heroicons/react/16/solid"
import classNames from "classnames"
import React, { FC, useEffect } from "react"

interface Props {
  info?: TTransaction
}
const TransactionCard: FC<Props> = ({ info }) => {

    useEffect(() => {
        console.log(info?.type)
    }, [info])
  return (
    <div
      className={classNames(
        `rounded-3xl p-5 mb-10 transaction-card ${info?.type.toLowerCase() === "expense" ? "bg-red-100" : "bg-emerald-100"}`
      )}
    >
      <div className="flex items-center justify-between">
        <ShoppingCartIcon
          className={`h-25 w-25 text-white p-5 rounded-3xl ${info?.type.toLowerCase() === "expense" ? "bg-red-200" :" bg-emerald-400"}`}
        />
        <div className="flex content-center">
          <div className="ml-5">
            <p className="font-medium text-4xl mb-3">Grocery</p>
            <p className="text-xl">Oct 31, 2025</p>
          </div>
        </div>
        <div className="ml-5">
          <p>Savings</p>
          <p className="text-xl">1 week meal</p>
        </div>
        <div className="ml-5 text-black">
          <p>PHP 5,000</p>
        </div>
      </div>
    </div>
  )
}

export default TransactionCard
