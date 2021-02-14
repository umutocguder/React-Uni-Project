import React, { useState, useEffect } from "react";
import "./Widgets.css";
import Mapss from "./Mapss";
import "./Feed.css";
import Post from "./Post";
import {ReactComponent as ReactLogo} from './images/27 .svg';
import { Button } from "@material-ui/core";
import {
  Switch,
  Route,
  Link,
  BrowserRouter as Router,
  Redirect,
} from "react-router-dom";
import db from "./firebase";
import HamaIcon from "./images/28 .png";
import HamaIcon1 from "./images/8 .png";
import HamaIcon2 from "./images/6 .png";
import HamaIcon3 from "./images/1 .png";
import HamaIcon4 from "./images/17 .png";
import HamaIcon5 from "./images/4 .png";
import HamaIcon6 from "./images/13 .png";
import HamaIcon7 from "./images/15 .png";
import HamaIcon8 from "./images/21 .png";
import HamaIcon9 from "./images/23 .png";

import TweetBox from "./TweetBox";
import FlipMove from "react-flip-move";
import TwitterIcon from "@material-ui/icons/Twitter";
import SidebarOption from "./SidebarOption";
import InstagramIcon from '@material-ui/icons/Instagram';
import SearchIcon from "@material-ui/icons/Search";


function App() {

  db.collection("sehirler").get().then(function(querySnapshot) {
    querySnapshot.forEach(function(doc) {
        console.log(doc.id, " => ", doc.data());
    });
});
  /*
  const [posts, setPosts] = useState([]);

  useEffect(() => {
      //önrmli hepsi birer birer dbye giriyor
    db.collection("posts").onSnapshot((snapshot) =>
      setPosts(snapshot.docs.map((doc) => doc.data()))
    );
  }, []);
  */
  return (
    <Router>
    <div>
      <div className="feed">

       <div className="imagess">
       <img src= {HamaIcon} alt= "hama" height={70}/>
       <img src = {HamaIcon1} alt= "hama" height={70}/> 
       <img src = {HamaIcon2} alt= "hama" height={70}/>   
        <img src = {HamaIcon3} alt= "hama" height={70}/> 
        <img src = {HamaIcon4} alt= "hama" height={70}/> 
        <img src = {HamaIcon5} alt= "hama" height={70}/> 
        <img src = {HamaIcon6} alt= "hama" height={70}/> 
        <img src = {HamaIcon7} alt= "hama" height={70}/> 
        <img src = {HamaIcon8} alt= "hama" height={70}/> 
        <img src = {HamaIcon9} alt= "hama" height={70}/> 
        <img src= {HamaIcon} alt= "hama" height={70}/>
        <img src = {HamaIcon1} alt= "hama" height={70}/> 
        <img src = {HamaIcon2} alt= "hama" height={70}/>   
         <img src = {HamaIcon3} alt= "hama" height={70}/> 
         <img src = {HamaIcon4} alt= "hama" height={70}/> 
         <img src = {HamaIcon5} alt= "hama" height={70}/> 
         <img src = {HamaIcon6} alt= "hama" height={70}/> 
         <img src = {HamaIcon7} alt= "hama" height={70}/> 
        </div>
       <h1 className="qqq">Bir Bilenle Gez !!!</h1>
     <ReactLogo className="reactlogo"/> 

    

      <div className="widgets">
     
      <Button variant="outlined" className="sidebar_tweet" fullWidth ><Link to="/Giris"  >Giriş Yap</Link></Button>
      <Button variant="outlined" className="sidebar_tweet" fullWidth><Link to="/Kayit">Kayıt Ol</Link></Button>
     
       
        </div>

      

      <div className="widgets__input">
        <SearchIcon className="widgets__searchIcon" />
        <input placeholder="Şehir ya da profil ara" type="text" />
      </div>





  
      
      
  <div className="feed">
{/* 
        {posts.map((post) => (
          <Post
            key={post.text}
            displayName={post.displayName}
            username={post.username}
            verified={post.verified}
            text={post.text}
            avatar={post.avatar}
            image={post.image}
          />
        ))}
*/}

        
    </div>







       <Button variant="outlined" className="sidebar_tweet" fullWidth><Link to="/sehir">Adana</Link></Button>
      
      {  /*  <h1>Bölgelerimiz ve şehirlerimizin detaylı bilgileri için;</h1>
    <Mapss/>*/}
       </div>

       </div>
       
       <Switch>
       
       <Route path="/Giris" exact>
       </Route>
       <Route path="/Kayit" exact>
       </Route>
       <Route path="/Adana" exact>
       </Route>
       <Route path="/Konya" exact>
       </Route>
       <Route path="/" exact>
       </Route>
   
       </Switch>
       </Router>
    
  );
}

export default App;
    
   {/*
          "Adana",
          "Adıyaman",
          "Afyonkarahisar",
          "Ağrı",
          "Amasya",
          "Ankara",
          "Antalya",
          "Artvin",
          "Aydın",
          "Balıkesir",
          "Bilecik",
          "Bingöl",
          "Bitlis",
          "Bolu",
          "Burdur",
          "Bursa",
          "Çanakkale",
          "Çankırı",
          "Çorum",
          "Denizli",
          "Diyarbakır",
          "Edirne",
          "Elazığ",
          "Erzincan",
          "Erzurum",
          "Eskişehir",
          "Gaziantep",
          "Giresun",
          "Gümüşhane",
          "Hakkâri",
          "Hatay",
          "Isparta",
          "Mersin",
          "İstanbul",
          "İzmir",
          "Kars",
          "Kastamonu",
          "Kayseri",
          "Kırklareli",
          "Kırşehir",
          "Kocaeli",
          "Konya",
          "Kütahya",
          "Malatya",
          "Manisa",
          "Kahramanmaraş",
          "Mardin",
          "Muğla",
          "Muş",
          "Nevşehir",
          "Niğde",
          "Ordu",
          "Rize",
          "Sakarya",
          "Samsun",
          "Siirt",
          "Sinop",
          "Sivas",
          "Tekirdağ",
          "Tokat",
          "Trabzon",
          "Tunceli",
          "Şanlıurf",
          "Uşak",
          "Van",
          "Yozgat",
          "Zonguldak",
          "Aksaray",
          "Bayburt",
          "Karaman",
          "Kırıkkale",
          "Batman",
          "Şırnak",
          "Bartın",
          "Ardahan",
          "Iğdır",
          "Yalova",
          "Karabük",
          "Kilis",
          "Osmaniye",
          "Düzce",
          
       */}