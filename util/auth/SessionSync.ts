"use client"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useAppDispatch } from "@/store"
import { clearUser, setUser } from "@/store/slice/userSlice"

export default function SessionSync() {
  const { data: session, status } = useSession()
  const dispatch = useAppDispatch()

  const setUserData = async () => {
    const res = await fetch(`/api/user/${session?.user.id}`)
    const user = await res.json()
    
    if (status === "authenticated" && !!user) {
      dispatch(
        setUser({...user?.data})
      )
    } else if (status === "unauthenticated") {
      dispatch(clearUser())
    }
  }

  useEffect(() => {
    if(session) {
        setUserData()
    }
  }, [status, session])

  return null
}
