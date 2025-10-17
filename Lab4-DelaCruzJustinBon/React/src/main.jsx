import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import App from './App.jsx'
import Posts from './Posts.jsx'
import Post from './Post.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}/>
      <Route path="posts" element={<Posts />}/>
      <Route path="posts/:id" element={<Post />}/>
    </Routes>
  </BrowserRouter>
)
