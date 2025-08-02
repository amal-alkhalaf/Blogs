import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Root from './pages/Root.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'

const routes= createBrowserRouter([
  {path:'/',
    element: <Root />,
    children:[
      {path:'', element: <Home />},
      {path:'about',element: <About />},
      {path:'signin',element: <SignInPage />},
      {path:'signup',element: <SignUpPage />},
    ]
  }
],{
  basename : "/Blogs"
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes}/>
  </StrictMode>,
)
