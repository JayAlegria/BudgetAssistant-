"use client"
import styles from "./page.module.scss"
import PageWrapper from "@/components/layout/PageWrapper"
import Button from "@/components/buttons/Button"
import { BanknotesIcon } from "@heroicons/react/16/solid"
import { useRouter } from "next/navigation"
export default function Home() {
  const router = useRouter()

  return (
    <PageWrapper backgroundColor="bg-emerald-50">
      <div className={styles["content"]}>
        <BanknotesIcon className="w-70 h-70 text-teal-500 mx-auto" />
        <h1 className={`${styles["text-logo"]} text-teal-500 mb-10`}>Budget Assistant</h1>
        <div className={styles["actions"]}>
          <Button text="Login" backgroundColor="bg-emerald-500" onClick={() => router.push("/login")} />
          <Button text="Sign Up" onClick={() => router.push("/signup")} />
        </div>
      </div>
    </PageWrapper>
  )
}
