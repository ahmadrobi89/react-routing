import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home';
import About from './components/About';
import Dashboard from './components/Dashboard';
import DashboardItems from './components/DashboardItems';
import NotFoundPage from './components/NotFoundPage';

const router = createBrowserRouter([
  {path: "/", element: <Home />},
  {path: "/dashboard", element: <Dashboard />},
  {path: "/about", element: <About />},
  {path: "*", element: <NotFoundPage />},
  {path: "/dashboard/:id", element: <DashboardItems />},
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
