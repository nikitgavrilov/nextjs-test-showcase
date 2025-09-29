import { IPost } from "@/shared/IPost"
import React from "react"

interface PostItemProps {
  post: IPost
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {
  return (
    <li
      key={post.id}
      className={"border p-4 rounded"}
    >
      <h3 className={"font-semibold"}>
        {post.id}. {post.title}
      </h3>
      <p className={"text-sm text-gray-600"}>{post.body}</p>
    </li>
  )
}

export default PostItem
