import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import MasterLayout from './Components/MasterLayout/MasterLayout'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Skills from './Components/Skills/Skills'
import Exp from './Components/Experience/Exp'
import Work from './Components/Work/Work'
import NotFound from './Components/NotFound/NotFound'

function App() {

  const routes= createBrowserRouter([
    {
      path:'/',
      element: <MasterLayout/>,
      errorElement: <NotFound/>,
      children:[
        {index: true , element: <Home/>},
        {path: 'home', element: <Home/>},
        {path: 'about', element: <About/>},
        {path: 'skills', element: <Skills/>},
        {path: 'experience', element: <Exp/>},
        {path: 'work', element: <Work/>}
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
