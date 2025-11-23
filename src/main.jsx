import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Layout from './layout.jsx'
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx' 
import Github, { githubInfoLoader } from './components/Github/Github.jsx' 


//creating router method -1st method
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [{
      path: "",
      element: <Home />
    },
    {
      path: "about",
      element: <About />
    },
    {
      path:"contact",
      element:<Contact/>
    },
    {
      path:"user/:userid",
      element :<User/>
    },
    {
      loader:githubInfoLoader,
      path:"github",
      element :<Github/>
    }
    ]
  }
])


//OR u can use this way also for routing nested routing using react router -2nd method
// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path='/' element={<Layout />}>
//       <Route path='' element={<Home />} />
//       <Route path='about' element={<About />} />
//       <Route path='contact' element={<Contact />} />
//       <Route path='user/:userid' element={<User />} />
//       <Route 
//       loader={githubInfoLoader}
//       path='github' 
//       element={<Github />}
//        />
//     </Route>
//   )
// )



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
