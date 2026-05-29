import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router'; 
import './index.css';


import MainLayout from './layout/MainLayout.jsx';
import PokemonList from './components/PokemonList.jsx';
import PokemonDetail from './pages/PokemonDetail.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, 
    children: [
      {
        path: "/",
        element: <PokemonList />, 
        children: [
          {
            path: "pokemon/:name",
            element: <PokemonDetail />, 
          },
        ],
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);