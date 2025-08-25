import React from "react";
import reactImg from "../../assets/react2.png";
import "./Header.css";


const ReactDESC = ["Hello", "Hai", "Namaste"];

function randomHead(max) {
  return Math.floor(Math.random() * (max * 1));

}
export default function Header() {
  const description = ReactDESC[randomHead(3)];
  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Beginner</h1>
      <p>
        {description} Guys ,I am Manish this is my First basic steps of learning
        ReactJS
        {/* Fundamental React concepts you will need for almost any app you are
        going to build! */}
      </p>
    </header>
  );
}

