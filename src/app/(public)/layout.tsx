import Header from "@/components/Header/Header"
import type { PropsWithChildren } from "react"

export default function Layour({ children }: PropsWithChildren<unknown>) {
  return (
    <div>
      <Header />
      <main className={"max-w-[1440px] mx-auto px-4"}>{children}</main>
    </div>
  )
}
