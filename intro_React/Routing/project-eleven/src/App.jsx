
import './App.css'
import { createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from './Components/Home';
import About from './Components/About';
import Dasboard from './Components/Dasboard';
import Navbar from './Components/Navbar';
import ParamComp from './Components/ParamComp';
import Courses from './Components/Courses';
import Mocktest from './Components/Mocktest';
import Reports from './Components/Reports';
import NotFound from './Components/NotFound';


  const router = createBrowserRouter(
    [
      {
        path:"/",
        element: 
        <div>
         <Navbar/>
         <Home/>
        </div>
       
      },

      {
        path:"/about",
        element:
        <div>
         <Navbar/>
         <About/>
        </div> 
      },

      {
        path:"/dashboard",
        element:
        <div>
        <Navbar/>
        <Dasboard/>
        </div>,
        children:[
          {
            path:'courses',
            element: <Courses/>
          },
          {
            path:'mock-test',
            element: <Mocktest/>
          },
          {
            path:'reports',
            element: <Reports/>
          }
        ]
      },
      
      {
        path:"/student/:id",
        element:
        <div>
          <Navbar/>
          <ParamComp/>
        </div>
      },
      {
        path:'*',
        element:<NotFound/>
      }
    ]
  );

function App() {



  return (
  <div>
    <RouterProvider router={router} />
  </div>
  )
}

export default App
