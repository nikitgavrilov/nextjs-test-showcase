import React from "react"

interface MenuTitleProps {
  title: string
  color?: string
}

const PageTitle: React.FC<MenuTitleProps> = ({ title, color }) => {
  return <h2 className={`mb-4 text-2xl ${color}`}>{title}</h2>
}

export default PageTitle
