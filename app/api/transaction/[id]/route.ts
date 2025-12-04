import { prisma } from "@/util/prisma/prisma"
import { isNotValidID } from "@/util/validators/validateId"
import { NextRequest, NextResponse } from "next/server"

type TParams = {
  params: {
    id: string
  }
}

export async function GET(req: NextRequest, { params }: TParams) {
  const paramsVal = await params

  try {
    if (!paramsVal.id || isNotValidID(paramsVal.id)) {
      return NextResponse.json({ success: false, message: "Invalid or missing transaction ID" }, { status: 400 })
    }
    const transaction = await prisma.transaction.findUnique({ where: { id: paramsVal.id } })
    if (!transaction) {
      return NextResponse.json({ success: false, message: "Transaction not found" }, { status: 404 })
    }
    return NextResponse.json({ success: true, data: transaction })
  } catch (error: any) {
    console.error("Error fetching transaction:", error)
    return NextResponse.json(
      { success: false, message: "Internal Server Error", error: error.message },
      { status: 500 }
    )
  }
}

export async function DELETE(req: NextRequest, { params }: TParams) {
  try {
    const paramsVal = await params

    if (!paramsVal.id || isNotValidID(paramsVal.id)) {
      return NextResponse.json({ success: false, message: "Invalid or missing transaction ID" }, { status: 400 })
    }

    const transaction = await prisma.transaction.findUnique({ where: { id: paramsVal.id } })

    if (!transaction) {
      return NextResponse.json({ success: false, message: "Transaction not found!" }, { status: 404 })
    }
    await prisma.transaction.delete({ where: { id: paramsVal.id } })
    return NextResponse.json({ success: true, message: `Transaction ${paramsVal.id} deleted` })
  } catch (error: any) {
    console.error("Error fetching transaction:", error)
    return NextResponse.json(
      { success: false, message: "Internal Server Error", error: error.message },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest, { params }: TParams) {
  try {
    const paramsVal = await params
    const payload = await req.json()

    if (!paramsVal.id || isNotValidID(paramsVal.id)) {
      return NextResponse.json({ success: false, message: "Invalid or missing transaction ID" }, { status: 400 })
    }
    const transaction = await prisma.transaction.findUnique({ where: { id: paramsVal.id } })

    if (!transaction) {
      return NextResponse.json({ success: false, message: "Transaction not found!" }, { status: 404 })
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedTransaction = await tx.transaction.update({
        where: { id: paramsVal.id },
        data: payload ? payload : transaction,
      })

      if (updatedTransaction.type !== transaction.type && payload.type === "INCOME") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: {
            expenses: { decrement: transaction.amount },
            income: { increment: transaction.amount },
          },
        })
      }

      if (updatedTransaction.type !== transaction.type && payload.type === "EXPENSE") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: {
            income: { decrement: transaction.amount },
            expenses: { increment: transaction.amount },
          },
        })
      }

      if (payload.type === "INCOME") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: { income: { increment: payload.amount - transaction.amount } },
        })
      }
      if (payload.type === "EXPENSE") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: { expenses: { increment: payload.amount - transaction.amount } },
        })
      }

      return updatedTransaction
    })

    return NextResponse.json({ success: true, data: result })
  } catch (error: any) {
    console.error("Error fetching transaction:", error)
    return NextResponse.json(
      { success: false, message: "Internal Server Error", error: error.message },
      { status: 500 }
    )
  }
}
