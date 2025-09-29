"use client"

import Modal from "@/components/Modal/Modal"
import PageTitle from "@/components/PageTitle"
import PostForm from "@/components/PostForm"
import PostItem from "@/components/PostItem"
import { PAGES } from "@/config/public-pages.config"
import { api } from "@/services/api"
import { IPost } from "@/shared/IPost"
import React, { useEffect, useState } from "react"

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [posts, setPosts] = useState<IPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const handlePostCreated = (newPost: IPost) => {
    setPosts(prev => [newPost, ...prev]) // добавляем в начало
    setIsModalOpen(false)
  }

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await api.getPosts()
        setPosts(data)
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message)
        } else console.log("Не удалось загрузить посты")
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  if (loading) return <p className={"text-center py-8"}>Загрузка постов...</p>
  if (error) return <p className={"text-center py-8 text-red-500"}>Ошибка: {error}</p>

  return (
    <section>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      >
        <PostForm onPostCreated={handlePostCreated} />
      </Modal>
      <div className={"my-8"}>
        <PageTitle
          color={PAGES.CSR.color}
          title={PAGES.CSR.title}
        />
        <p className={"max-w-[800px]"}>
          Страница сначала загружается как «пустая оболочка». Потом JavaScript в браузере подгружает
          данные.
        </p>
      </div>

      <div className={"mt-6"}>
        <h2 className={"text-xl font-bold mb-4"}>Посты (CSR — загружены в браузере)</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className={"bg-green-800 hover:bg-green-900 rounded p-1.5 mb-4 cursor-pointer"}
        >
          Создать новый пост
        </button>
        <ul className={"space-y-4"}>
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
