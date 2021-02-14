import React from "react";
import "./Widgets.css";
import { Button } from "@material-ui/core";
import {
  TwitterTimelineEmbed,
  TwitterTweetEmbed,
} from "react-twitter-embed";
import {
  Switch,
  Route,
  Link,
  BrowserRouter as Router,
  Redirect,
} from "react-router-dom";
import SearchIcon from "@material-ui/icons/Search";
import InstagramEmbed from 'react-instagram-embed';

function Widgets() {
  return (
    <div className="widgets">
    <Router>
 
    <Button variant="outlined" className="sidebar_tweet" fullWidth><Link to="/Giris">Giriş Yap</Link></Button>
    <Button variant="outlined" className="sidebar_tweet" fullWidth><Link to="/Kayıt">Kayıt Ol</Link></Button>
   
    <Switch>


    <Route path="/Giris" exact>
    </Route>
    <Route path="/Kayıt" exact>
    
    </Route>
    <Route path="/" exact>
    </Route>

    </Switch>
    </Router>
      <div className="widgets__input">
        <SearchIcon className="widgets__searchIcon" />
        <input placeholder="Ne arıyodun" type="text" />
      </div>

      <div className="widgets__widgetContainer">

        <TwitterTweetEmbed tweetId={"1319912352356143105"} />

        <TwitterTimelineEmbed
          sourceType="profile"
          screenName="hamaturist"
          options={{ height:400}}
        />
        
<InstagramEmbed
url='https://www.instagram.com/hamaturist/'
clientAccessToken='123|456'
maxWidth={320}
hideCaption={false}
containerTagName='div'
protocol=''
injectScript
onLoading={() => {}}
onSuccess={() => {}}
onAfterRender={() => {}}
onFailure={() => {}}
/>

      </div>
    </div>
  );
}

export default Widgets;
