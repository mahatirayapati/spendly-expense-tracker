import {useState} from "react";
import Landing from "./pages/landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
function App() {
  const [currentPage, setCurrentPage] = useState("landing");
  return(
    <>
    {currentPage==="landing" &&(
      <Landing onGetStarted={()=>setCurrentPage("auth")}/>
    )}
    {currentPage==="auth" &&(
      <Auth 
      onAuthenticated={()=>setCurrentPage("dashboard")}
      onBackToLanding={()=>setCurrentPage("landing")}
      />
    )}
    {currentPage==="dashboard" &&(
      <Dashboard />
    )}
    </>
  )
}


export default App;