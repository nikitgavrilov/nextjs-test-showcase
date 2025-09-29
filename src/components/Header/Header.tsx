import React from "react"
import Menu from "./Menu"

const Header: React.FC = () => {
  return (
    <header className={"bg-zinc-900 px-4"}>
      <Menu />
    </header>
  )
}

export default Header
