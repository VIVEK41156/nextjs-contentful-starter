import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import RootLayout from './routes/RootLayout.jsx'
import Home from './routes/Home.jsx'
import About from './routes/About.jsx'
import Blogs from './routes/Blogs.jsx'
import BlogDetail from './routes/BlogDetail.jsx'
import Discovery from './routes/Discovery.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'blogs', element: <Blogs /> },
      { path: 'blogs/:slug', element: <BlogDetail /> },
      { path: 'discovery', element: <Discovery /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)

