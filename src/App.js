import Navbar from "./components/Navbar";
import Grid from "./components/Grid"
import {
  BrowserRouter as Router,
  Link,
  Switch,
  Route
} from "react-router-dom";
import { useLocation } from 'react-router-dom';
function App() {
  return (
   <>
   <Router>
    <Navbar/>
    <Switch>
      <Route path="/general">
   <Grid cat="general"/>
   </Route>
   
   <Route path="/sports">
   <Grid cat="sports"/>
   </Route>

   <Route path="/business">
   <Grid cat="business"/>
   </Route>

   <Route path="/entertainment">
   <Grid cat="entertainment"/>
   </Route>

   <Route path="/health">
   <Grid cat="health"/>
   </Route>

   <Route path="/science">
   <Grid cat="science"/>
   </Route>

   <Route path="/technology">
   <Grid cat="technology"/>
   </Route>
   </Switch>
   </Router>
   </>
  );
}

export default App;
