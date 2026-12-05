import React from "react";

function Props(props) {
  return (
    <div className="border rounded-lg p-4">
      <h1 className="text-xl font-bold">Hello, {props.name}</h1>
      <p>Age: {props.age}</p>
    </div>
  );
}

export default Props;
