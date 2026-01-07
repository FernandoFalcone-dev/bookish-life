import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import App from './App'
import Home from './pages/Home'
import { homeLoader } from './pages/homeLoader'
import { bookLoader } from './pages/bookLoader'
import BookDetailsModal from './components/BookDetailsModal'
import Cart from './pages/Cart'

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "/",
        Component: Home,
        loader: homeLoader,
        children: [
          {
            path: "book/:bookId",
            Component: BookDetailsModal,
            loader: bookLoader,
          }
        ]
      },
      {
        path: "cart",
        Component: Cart,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
