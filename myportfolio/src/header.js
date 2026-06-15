import { useState } from "react";

function Header() {
  const [name, setName] = useState("Esther"); //name in this case is the getter while setName is the setter. useState is a hook that allows us to add state to our functional components. it returns an array with two elements: the current state and a function that updates the state. we can use array destructuring to assign these values to variables.
  const [count, setCount] = useState(8);
  const handlenameChange = () => {
    const names = ["Henry", "Esther", "Aliyah", "Mary"];

    const randomIndex = Math.floor(Math.random() * names.length);
    setName(names[randomIndex]);
  };
  const handleClick = () => {
    setCount(count * 2);
    console.log(count);
  };
  const handleClick2 = (name) => {
    console.log(`You clicked the button! ${name}`);
  };
  return (
    <div className="App">
      <header className="App-header">
        <p onDoubleClick={() => handlenameChange()}>Hi {name}! Welcome back.</p>
        <button onClick={handlenameChange}>Change Name</button>
        <button onClick={handleClick}>Click!</button>
        <button onClick={() => handleClick2("Esther")}>Click Again!</button>
      </header>
    </div>
  );
}

export default Header;
