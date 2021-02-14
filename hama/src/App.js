import Sidebar from "./Sidebar";
import Mapss from "./Mapss";
import NewFeed from "./NewFeed";
import Feed from "./Feed";
import Widgets from "./Widgets";
import "./App.css";
import React from "react";

import {
  Switch,
  Route,
  Link,
  BrowserRouter as Router,
  Redirect,
} from "react-router-dom";
import { Domain } from "@material-ui/icons";
function App() {
  return (
    <Router>
      <div>
        {true ? <Redirect to="/girissizhome" /> : <Redirect to="/girislihome" />}
        <div className="app">
          <Sidebar/>
          <NewFeed/>
          <Feed/>
        </div>
      </div>
      <Switch>
        <Route path="/" exact></Route>
      </Switch>
    </Router>
  );
}

export default App;
