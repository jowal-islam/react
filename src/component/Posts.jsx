import { use } from "react"
import Post from "./Post"
export default function Posts({postPromise}){
    const posts = use(postPromise)
    console.log(posts)
    return (
      <div>
          <h1>post here </h1>
        {
            posts.map(post => <Post post={post}></Post>)
        }
      </div>
    )
}