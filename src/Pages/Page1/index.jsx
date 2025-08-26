import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { usePreNumber } from "./components/usePreNumber";

const index = () => {
  const [number, setNumber] = useState(0);
  const previouseNumber = usePreNumber(number);
  return (
    <div>
      <h1>Page1</h1>
      <h3>number: {number}</h3>
      <h3>previous number: {previouseNumber}</h3>
      <button onClick={() => setNumber(number + 1)}>加一</button>
      <button onClick={() => setNumber(number - 1)}>減一</button>
      <Link to="/">回到首頁</Link>
    </div>
  );
};

export default index;
