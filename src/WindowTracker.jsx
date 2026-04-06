import React from "react";
import { useState } from "react";
import { useEffect } from "react";

function WindowTracker() {

  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

 
  const handleResize = () => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

 
  return (
    <div>
      <h1>Width: {width}</h1>
      <h1>Height: {height}</h1>
    </div>
  );
}
export default WindowTracker