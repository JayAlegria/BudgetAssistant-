"use client"
import React, { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { RootState, useAppSelector } from "@/store"
import PageWrapper from "@/components/layout/PageWrapper"
import PageContentWrapper from "@/components/layout/PageContentWrapper"
import DashBoardHeader from "@/components/layout/PageHeaders/DashBoardHeader"
import TransactionCard from "@/components/transaction/TransactionCard"
import { TTransaction } from "@/util/types/response/transaction"

export default function Page() {
  const [transactions, setTransactions] = useState<TTransaction[]>([])
  const router = useRouter()
  const { isAuthenticated, info: user } = useAppSelector((state: RootState) => state.user)
  const { status } = useSession()

  const getTransactions = async () => {
    const res = await fetch(`/api/transaction?userId=${user?.id}`)
    const { data } = await res.json()
    setTransactions(data)
  }

  useEffect(() => {
    if (!isAuthenticated && status !== "loading") {
      router.push("/login")
    }
    getTransactions()
  }, [isAuthenticated])

  return (
    <PageWrapper backgroundColor="bg-emerald-400" header={<DashBoardHeader />}>
      <PageContentWrapper>
        {transactions?.map((t) => (
          <TransactionCard key={t.id} info={t} />
        ))}
        <button>Create Transaction</button>
      </PageContentWrapper>
    </PageWrapper>
  )
}
