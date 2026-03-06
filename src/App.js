import logo from './logo.svg';
import './App.css';
import Click from './Click';
import Key from './Key';
import Mouse from './events/Mouse';
import Copy from './events/Copy';
import List from './list&key/List'
import WithUse from './list&key/WithUse';
import Form from './forms/Form';
import Registration from './forms/Registration';
import Validation from './forms/Validation';
import Once from './useEffect/Once';
import Update from './useEffect/Update';
import Time from './useEffect/Time';
import Fetch from './fetch/Fetch';
import Route from './router/Route';
import Home from './router/Home';
import About from './router/About';
import {createBrowserRouter,RouterProvider} from "react-router-dom"

const route=createBrowserRouter([
  {
    path:"/",
    element:<Route/>
  },
  {
    path:"/home",
    element:<Home/>
  }
])
function App() {
  return (              
  <RouterProvider router={route}/>
     );
}

export default App;
