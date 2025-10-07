import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import Root from './Layouts/Root.jsx'
import PlantDetails from './pages/PlantDetails.jsx'
import axios from 'axios'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import Cart from './pages/Cart.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    hydrateFallbackElement : <LoadingSpinner></LoadingSpinner>,
    children: [
      {
        index : true,
        element : <Home></Home>,
        loader : () => fetch('https://openapi.programming-hero.com/api/plants')
      },
      {
        path: '/home',
        loader : () => fetch('https://openapi.programming-hero.com/api/plants'),
        element : <Home></Home>
      },
      {
        path: 'contact',
        element: <Contact></Contact>
      },
      {
        path: 'about',
        // element : <About></About>
        Component: About
      },
      {
        path : 'plant-details/:id',
        loader : ({params}) => axios(`https://openapi.programming-hero.com/api/plant/${params.id}`),  
        Component : PlantDetails
      },
      {
        path : 'cart',
        Component : Cart
      }
    ]
  },


])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
