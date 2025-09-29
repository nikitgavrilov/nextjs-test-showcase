import PageTitle from "@/components/PageTitle"
import PostItem from "@/components/PostItem"
import { PAGES } from "@/config/public-pages.config"
import { api } from "@/services/api"
import { IPost } from "@/shared/IPost"
import React from "react"

export const revalidate = 30

const Page = async () => {
  const posts: IPost[] = await api.getPosts()

  return (
    <section>
      <div className="my-8">
        <PageTitle
          color={PAGES.ISR.color}
          title={PAGES.ISR.title}
        />
        <p className="max-w-[800px]">
          Сначала страница генерируется статически (как SSG). Но после деплоя, каждые 30 секунд,
          Next.js может обновить её в фоне.
        </p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-bold mb-4">Посты (ISR — обновляются каждые 30 сек)</h2>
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
