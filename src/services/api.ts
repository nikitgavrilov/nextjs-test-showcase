import { IPost } from "@/shared/IPost"

class ApiService {
  private baseUrl = "https://jsonplaceholder.typicode.com"

  async getPosts(): Promise<IPost[]> {
    const response = await fetch(this.baseUrl + "/posts")
    return await response.json()
  }

  async сreatePost(title: string, body: string): Promise<IPost> {
    const postData = {
      title: title,
      body: body,
      userId: 1,
    }

    const response = await fetch(this.baseUrl + "/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    })

    return await response.json()
  }
}

export const api = new ApiService()
