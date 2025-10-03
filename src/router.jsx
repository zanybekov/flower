import {createBrowserRouter} from 'react-router-dom'
import Layout from './Layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Catalog from './pages/Catalog'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import News from './pages/News'
import Team from './pages/Team'
import User from './pages/User'
import Flower from './pages/Flower'
import NotFound from './pages/NotFound'
import Favorite from './pages/Favorite'
import Basket from './pages/Basket'

export const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
        path: "/",
        element: <Home/>
    },
    {
        path: "/about",
        element: <About/>
    },
    {
        path: "/catalog",
        element: <Catalog/>
    },
    {
        path: "/contact",
        element: <Contact/>
    },
    {
        path: "/gallery",
        element: <Gallery/>
    },
    {
        path: "/news",
        element: <News/>
    },
    {
        path: "/team",
        element: <Team/>
    },
    {
        path: "/user",
        element: <User/>
    },
    {
        path: "/flower/:id",
        element: <Flower/>
    },
    {
        path: "/favorite",
        element: <Favorite/>
    },
    {
        path: "/basket",
        element: <Basket/>
    },
    {
        path: "*",
        element: <NotFound/>
    },
        ]
    }
])
