import React from "react";
import "./Sidebar.css";
import HamaIcon from "./images/28 .png";
import TwitterIcon from "@material-ui/icons/Twitter";
import SidebarOption from "./SidebarOption";
import HomeIcon from "@material-ui/icons/Home";
import MailOutlineIcon from "@material-ui/icons/MailOutline";
import PermIdentityIcon from "@material-ui/icons/PermIdentity";
import LinkedInIcon from '@material-ui/icons/LinkedIn';
import InstagramIcon from '@material-ui/icons/Instagram';
import FacebookIcon from '@material-ui/icons/Facebook';
import MessageIcon from '@material-ui/icons/Message';
import YouTubeIcon from '@material-ui/icons/YouTube';
import SettingsIcon from '@material-ui/icons/Settings';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import "./Widgets.css";
import { Button } from "@material-ui/core";
import {
  Switch,
  Route,
  Link,
  BrowserRouter as Router,
  Redirect,
} from "react-router-dom";

function topFunction() {
    window.scrollTo(0, 0);
  }
function Sidebar(){
    return (
        <Router>
        <div className="sidebar">
        




        <a  onClick={topFunction}>
        <img src = {HamaIcon} alt= "hama" height={190}  width={200}/>  
        </a>
       
        <a  onClick={topFunction} >
        <SidebarOption  active Icon={HomeIcon} text="Ana sayfa" onclick="console.log('The link was clicked.'); return false"/>
        </a>
       {/*   */}


      <Link to="/Mesajlar"  >
        <SidebarOption Icon={MessageIcon} text="Mesajlar" /></Link>
        <Link to="/Profil"  >
        <SidebarOption Icon={PermIdentityIcon} text="Profil" /></Link>
        <Link to="/Ayarlar"  >
        <SidebarOption Icon={SettingsIcon} text="Ayarlar" /></Link>
        <Link to="/GirissizHome"  >
        <SidebarOption Icon={ExitToAppIcon} text="Çıkış Yap" /></Link>


      
        <a className="a" href="mailto:hamaturist@gmail.com" >   
        <SidebarOption Icon={MailOutlineIcon} text="Mail" /> </a>
        <a className="a" href="https://www.instagram.com/hamaturist">      
           <SidebarOption Icon={InstagramIcon} text="Instagram" /></a>
           <a className="a" href="https://twitter.com/hamaturist">     
           <SidebarOption Icon={TwitterIcon} text="Twitter" /></a>
           <a className="a" href="https://www.facebook.com/HamaTurist ">     
        <SidebarOption Icon={FacebookIcon} text="Facebook" /></a>
        <a className="a"  href="https://youtube.com/channel/UCvX_9vI7o2GYpXksYYK1s3Q">    
         <SidebarOption Icon={YouTubeIcon} text="Youtube" /></a>
        <a className="a" href="https://www.linkedin.com/company/hamaturizm">    
           <SidebarOption Icon={LinkedInIcon} text="LinkedIn" /></a>

       
       </div>

       <Switch>
       
       <Route path="/Mesajlar" exact>
       </Route>
       <Route path="/Profil" exact>
       </Route>
       <Route path="/Ayarlar" exact>
       </Route>
       <Route path="/GirissizHome" exact>
       </Route>
       <Route path="/" exact>
       </Route>
   
       </Switch>
     </Router>

    );


}
export default Sidebar;