import React, { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'


const Dashboard = lazy(()=> import('./pages/Dasboard/Dashboard'))


export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout/>,
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <Dashboard/>
            </Suspense>
          )
        }
      ]
    }
  ])
return <RouterProvider router={router} />
}
