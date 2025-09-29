import { api } from "@/services/api"
import { IPost } from "@/shared/IPost"
import React, { FormEvent, useState } from "react"

const DEFAULT_POST = {
  title: "",
  body: "",
}

interface PostFormProps {
  onPostCreated: (post: IPost) => void
}

const PostForm: React.FC<PostFormProps> = ({ onPostCreated }) => {
  const [post, setPost] = useState<IPost>(DEFAULT_POST)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const newPost = await api.сreatePost(post.title, post.body)
      onPostCreated(newPost)
      setPost(DEFAULT_POST)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <h2 className={"text-2xl"}>Создать новый пост</h2>
      <form
        onSubmit={handleSubmit}
        className={"mt-2 flex flex-col gap-4"}
      >
        <div>
          <label
            className={"block"}
            htmlFor="title"
          >
            Заголовок *
          </label>
          <input
            required
            className={"border px-4 py-1 border-gray-400 rounded w-full"}
            type="text"
            id="title"
            value={post.title}
            onChange={e => setPost({ ...post, title: e.target.value })}
          />
        </div>
        <div>
          <label
            className={"block"}
            htmlFor="body"
          >
            Текст *
          </label>
          <textarea
            required
            className={"border px-4 py-1 border-gray-400 rounded w-full"}
            id="body"
            value={post.body}
            onChange={e => setPost({ ...post, body: e.target.value })}
          />
        </div>
        <div>
          <label
            htmlFor="file"
            className={"block"}
          >
            Изображение (опционально)
          </label>
          <input
            id="file"
            type="file"
            accept="image/*"
            className={"border px-4 py-1 border-gray-400 rounded"}
          />
        </div>
        <div>
          <button
            className={
              "px-4 py-2 text-lg rounded bg-sky-500 hover:bg-sky-600 transition-colors cursor-pointer"
            }
            type="submit"
          >
            Создать
          </button>
        </div>
      </form>
    </>
  )
}

export default PostForm
