import PageTitle from "@/components/PageTitle"
import { PAGES } from "@/config/public-pages.config"

export default function Home() {
  return (
    <section>
      <div className={"my-8"}>
        {<PageTitle title={PAGES.HOME.title} />}
        <p className="max-w-[800px]">Добро пожаловать</p>
      </div>
    </section>
  )
}

