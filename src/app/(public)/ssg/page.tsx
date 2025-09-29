import PageTitle from "@/components/PageTitle"
import PostItem from "@/components/PostItem"
import { PAGES } from "@/config/public-pages.config"
import { api } from "@/services/api"
import { IPost } from "@/shared/IPost"
import React from "react"

const Page = async () => {
  const posts: IPost[] = await api.getPosts()

  return (
    <section>
      <div className="my-8">
        <PageTitle
          color={PAGES.SSG.color}
          title={PAGES.SSG.title}
        />
        <p className="max-w-[800px]">
          HTML-страницы генерируются один раз — во время сборки проекта (next build). Потом эти
          готовые HTML-файлы просто отдаются пользователю мгновенно.
        </p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-bold mb-4">Посты (SSG — загружены при сборке)</h2>
        <ul className="space-y-4">
          {posts.slice(0, 6).map((post: IPost) => (
            <PostItem
              key={post.id}
              post={post}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Page
