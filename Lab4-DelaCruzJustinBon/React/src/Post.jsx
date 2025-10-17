import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import axios from 'axios'

export default function Post(){
  const [post, setPost] = useState({})
  const { id } = useParams()

  const getPost = async () => {
    try{
      const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      setPost(response.data)
    } catch(err){
      console.error(err)
    }
  }

  useEffect(()=>{
    getPost()
  }, [])

  return(
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-4">{post.title}</h2>
      <p className="text-gray-500">{post.body}</p>
      <Link to={"/posts"} className="text-blue-600 hover:underline">Back to posts</Link>
    </div>
  )
}