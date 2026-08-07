import "./index.scss";
import Loader from "react-loaders";
import AnimatedLetters from "../AnimatedLetters";
import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [letterClass, setLetterClass] = useState("text-animate");
  const refForm = useRef();
  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass("text-animate-hover");
    }, 3000);

    // returning an actual function
    return () => setTimeout(timer);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("gmail", "service_4q8m8pl", refForm.current, "template_13emslt")
      .then(
        () => {
          alert("Message successfully sent!");
          window.location.reload(false);
        },
        () => {
          alert("Failed to send the message, please try again");
        },
      );
  };

  return (
    <>
      <div className=" container contact-page">
        <div className="text-area">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={["C", "o", "n", "t", "a", "c", "t", " ", "M", "e"]}
              idx={15}
            />
          </h1>
          <p>
            Feel free to reach out if you have any questions or just want to say
            hello!
          </p>
        </div>
        <div className="contact-form">
          <form ref={refForm} onSubmit={sendEmail}>
            <ul>
              <li className="half">
                <input placeholder="Name" name="name" type="text" required />
              </li>

              <li className="half">
                <input placeholder="Email" name="email" type="email" required />
              </li>
              <li>
                <input
                  placeholder="Subject"
                  name="subject"
                  type="text"
                  required
                />
              </li>
              <li>
                <textarea placeholder="Message" name="message" required />
              </li>
              <li>
                <input type="submit" className="flat-button" value="SEND" />
              </li>
            </ul>
          </form>
        </div>

        <div className="map-info">
          Esther Adegbenro,
          <br />
          Lagos, Nigeria
          <br />
          <span>adegbenroesther307@gmail.com</span>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default Contact;
