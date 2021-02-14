import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Dropdown from "react-dropdown";
import "react-dropdown/style.css";
import classes from "./Register.module.css";

const options = [
  "Adana",
  "Adıyaman",
  "Afyon",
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
  "Hakkari",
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
  "Kmaraş",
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
  "Şanlıurfa",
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
];

const Register = (props) => {
  const [city, setCity] = useState(options[0]);
  const { register, handleSubmit, errors } = useForm();
  const { onSwitchState } = props;
  const nameInputBorder = errors.Name ? classes.errorInput : classes.input;
  const mailInputBorder = errors.Email ? classes.errorInput : classes.input;
  const passwordInputBorder = errors.Password
    ? classes.errorInput
    : classes.input;

  return (
    <form className={classes.form} onSubmit={handleSubmit(props.onSubmit)}>
      <h1 className={classes.headerText}>Join now.</h1>
      <div className={classes.mediaIconsContainer}>
        <div>
          <label htmlFor="file-input">
            <div className={classes.plusContainer}>
              <i className={["fas fa-plus", classes.mediaIcons].join(" ")} />
            </div>
          </label>
          <input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={(e) => props.setFile(e.target.files[0])}
          />
        </div>
        {props.file ? (
          <img
            className={classes.previewImage}
            src={URL.createObjectURL(props.file)}
            alt=""
          ></img>
        ) : (
          <img
            className={classes.previewImage}
            src="https://www.ctvalleybrewing.com/wp-content/uploads/2017/04/avatar-placeholder.png"
            alt=""
          ></img>
        )}
      </div>
      <input
        className={nameInputBorder}
        type="text"
        placeholder="Name"
        name="Name"
        ref={register({ required: true, minLength: 4, maxLength: 30 })}
      />
      <input
        className={mailInputBorder}
        type="text"
        placeholder="Email"
        name="Email"
        ref={register({ required: true, pattern: /^\S+@\S+$/i })}
      />
      <input
        className={passwordInputBorder}
        type="password"
        placeholder="Password"
        name="Password"
        ref={register({ required: true })}
      />
      <Dropdown
        options={options}
        onChange={(e) => setCity(e.value)}
        value={options[0]}
        name="city"
        placeholder="Select an option"
      />
      <input
        style={{ display: "none" }}
        name="city"
        value={city}
        ref={register({ required: true })}
      />
      <div className={classes.text}>{props.errorMessage}</div>
      <button className={classes.submitButton} type="submit">
        Register
      </button>
      <div className={classes.text} onClick={onSwitchState}>
        Already a member?
      </div>
    </form>
  );
};

export default Register;
