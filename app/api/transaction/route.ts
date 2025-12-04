import { prisma } from "@/util/prisma/prisma"
import { validateUser } from "@/util/validators/validateUser"
import { TransactionSchema } from "@/util/zodSchema"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json()
    const parsedPayload = TransactionSchema.safeParse(payload)

    if (!parsedPayload.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation Failed",
          errors: parsedPayload.error.flatten(),
        },
        { status: 400 }
      )
    }

    const data = parsedPayload.data

    const result = await prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.create({ data })
      if (transaction.type === "EXPENSE") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: {
            expenses: {
              increment: transaction.amount,
            },
          },
        })
      }

      if (transaction.type === "INCOME") {
        await tx.user.update({
          where: { id: transaction.userId },
          data: { income: { increment: transaction.amount } },
        })
      }
      return transaction
    })

    return NextResponse.json({ succes: true, data: result })
  } catch (error) {
    console.error("Error creating transaction:", error)
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get("userId")
  const type = searchParams.get("type")
  const date = searchParams.get("date")

  const checkUser = await validateUser(userId as string)
  if (!checkUser.ok) {
    return NextResponse.json({ success: false, message: checkUser.message }, { status: checkUser.status })
  }

  const filter: any = {
    userId,
    ...(type && { type }),
    ...(date && { date }),
  }

  try {
    const transactions = await prisma.transaction.findMany({
      where: filter,
    })

    console.log(transactions)
    return NextResponse.json({ success: true, data: transactions })
  } catch (error: any) {
    console.error("Internal Server Error", error)
    return NextResponse.json({ success: false, message: error.message }, { status: 500 })
  }
}
