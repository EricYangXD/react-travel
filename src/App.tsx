import React from "react";
import styles from "./App.module.css";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import { HomePage } from "./pages";

function App() {
  return (
    <div className={styles.App}>
      <BrowserRouter>
        {/* Switch切换整个页面，而不是把页面堆叠在一起 */}
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route path="/home" component={HomePage} />
          <Route path="/signin" render={() => <div>Sign In</div>} />
          <Route path="**" render={() => <div>404 Page Not Found</div>} />
        </Switch>
      </BrowserRouter>
    </div>
  );
}

export default App;
