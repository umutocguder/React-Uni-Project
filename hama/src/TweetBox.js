import React, { useState } from "react";
import "./TweetBox.css";
import { Avatar, Button } from "@material-ui/core";
import db from "./firebase";
import HamaIcon from "./images/1 .png";

function TweetBox() {
    const [tweetMessage, setTweetMessage] = useState("");
    const [tweetImage, setTweetImage] = useState("");
    
    const sendTweet = (e) => {
      // const sehirler = [  "Adana",
      // "Adıyaman",
      // "Afyonkarahisar",
      // "Ağrı",
      // "Amasya",
      // "Ankara",
      // "Antalya",
      // "Artvin",
      // "Aydın",
      // "Balıkesir",
      // "Bilecik",
      // "Bingöl",
      // "Bitlis",
      // "Bolu",
      // "Burdur",
      // "Bursa",
      // "Çanakkale",
      // "Çankırı",
      // "Çorum",
      // "Denizli",
      // "Diyarbakır",
      // "Edirne",
      // "Elazığ",
      // "Erzincan",
      // "Erzurum",
      // "Eskişehir",
      // "Gaziantep",
      // "Giresun",
      // "Gümüşhane",
      // "Hakkâri",
      // "Hatay",
      // "Isparta",
      // "Mersin",
      // "İstanbul",
      // "İzmir",
      // "Kars",
      // "Kastamonu",
      // "Kayseri",
      // "Kırklareli",
      // "Kırşehir",
      // "Kocaeli",
      // "Konya",
      // "Kütahya",
      // "Malatya",
      // "Manisa",
      // "Kahramanmaraş",
      // "Mardin",
      // "Muğla",
      // "Muş",
      // "Nevşehir",
      // "Niğde",
      // "Ordu",
      // "Rize",
      // "Sakarya",
      // "Samsun",
      // "Siirt",
      // "Sinop",
      // "Sivas",
      // "Tekirdağ",
      // "Tokat",
      // "Trabzon",
      // "Tunceli",
      // "Şanlıurf",
      // "Uşak",
      // "Van",
      // "Yozgat",
      // "Zonguldak",
      // "Aksaray",
      // "Bayburt",
      // "Karaman",
      // "Kırıkkale",
      // "Batman",
      // "Şırnak",
      // "Bartın",
      // "Ardahan",
      // "Iğdır",
      // "Yalova",
      // "Karabük",
      // "Kilis",
      // "Osmaniye",
      // "Düzce",];
      // sehirler.map(sehir => db.collection("sehirler").add({isim:sehir}));
      e.preventDefault();
      console.log("fdsfsadfsd");
      db.collection("posts").add({
        displayName: "Umut  Öçgüder",
        username: "umutocgdr",
        verified: true,
        text: tweetMessage,
        image: tweetImage,
        avatar:
          "https://raw.githubusercontent.com/umutocgdr/Hama/main/WhatsApp%20Image%202020-10-26%20at%2012.27.00%20AM-2.jpeg",
      }).then(res=> console.log(res));
      
  
      setTweetMessage("");
      setTweetImage("");
    };
    return (
        <div className ="tweetBox">
            <form>
            <div className ="tweetBox__input">
            <Avatar src = {HamaIcon} alt= "hama"/>
            <input
            onChange={(e) => setTweetMessage(e.target.value)}
            value={tweetMessage}
            placeholder="Olayın ne"
            type="text"
          />
            </div>
            <input
            value={tweetImage}
            onChange={(e) => setTweetImage(e.target.value)}
            className="tweetBox__imageInput"
            placeholder="Buraya resim urlsi gir hop bişiler"
            type="text"
          />
  
          <Button
            onClick={sendTweet}
            type="submit"
            className="tweetBox__tweetButton"
          >
            Paylaş
          </Button>
        </form>
        </div>
    )
}

export default TweetBox
