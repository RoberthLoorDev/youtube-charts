import { Outlet } from "react-router-dom";
import "./App.css";

function App() {
     return (
          <div id="app-container">
               <Outlet />
          </div>
     );
}

export default App;
