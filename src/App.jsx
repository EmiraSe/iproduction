import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './App.css';
 // import NavBar from "./components/NavBar/NavBar";
import RootLayout from "./components/Pages/Root";
import Gallery from "./components/Pages/Gallery";
import HomePage from "./components/Pages/Home";
import Contact from "./components/Pages/Contact";
import Services from "./components/Pages/Services";
import Weddings from "./components/Weddings/Weddings";
import Fashion from "./components/Fashion/Fashion";
import Engagement from "./components/Engagement/Engagement";
import Events from "./components/Events/Events";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const router = createBrowserRouter([
  {path: '/', element:<RootLayout/>,
    children: [
      {path:'/', element:<HomePage></HomePage>},
      {path:'/Gallery', element:<Gallery></Gallery>},
      {path:'/Services', element:<Services></Services>},
      {path:'/Contact', element:<Contact></Contact>},
      {path: '/Weddings', element:<Weddings></Weddings>},
      {path: 'Fashion', element:<Fashion></Fashion>},
      {path: 'Engagement', element:<Engagement></Engagement>},
      {path: 'Events', element:<Events></Events>},  
    ]
},
])


function App() {

  return (
   
    <div>
      
       <RouterProvider router={router}></RouterProvider>
    </div>
    
  );
}

export default App;
