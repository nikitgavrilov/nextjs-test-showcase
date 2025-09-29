import { PAGES } from "@/config/public-pages.config"
import Link from "next/link"
import React from "react"

const Menu: React.FC = () => {
  return (
    <nav className={"min-h-[60px] max-w-[1440px] mx-auto px-4 flex items-center"}>
      <ul className={"flex gap-5"}>
        {Object.entries(PAGES).map(([key, page]) => (
          <li
            key={key}
            className={page.color}
          >
            <Link href={page.path}>{page.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Menu
