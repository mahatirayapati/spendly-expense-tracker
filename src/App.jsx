import {useState} from "react";
import Landing from "./pages/landing";
import Auth from "./pages/Auth";
function App() {
  const [showAuth, setShowAuth] = useState(false);
  return showAuth?(
    <Auth />):(
      <Landing onGetStarted={()=>setShowAuth(true)} />
  );
}


export default App;