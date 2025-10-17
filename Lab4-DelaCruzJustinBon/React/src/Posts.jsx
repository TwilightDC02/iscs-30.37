import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import axios from 'axios'

export default function Posts(){
  const [posts, setPosts] = useState([])
  const [error, setError] = useState(null)

  const getPosts = async () => {
    try{
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
      setPosts(response.data)
    } catch(err){
      setError(err)
    }
  }

  useEffect(()=> {
    getPosts()
  }, [])

  return(
    <div className="p-8">
      <Link to={"/"} className="text-blue-600 hover:underline">Dictionary</Link>
      <h1 className="text-4xl font-bold mb-4">Posts</h1>

      {error ? (
        <div className="text-red-500"> {error} </div>
      ) : (
        <ul>
          {posts.map(post => (
            <li key={post.id} className="p-4">
              <Link to={`/posts/${post.id}`} className="text-blue-600 hover:underline">{post.title}</Link>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}