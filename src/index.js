import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// function Test() {
//   const [movieRating, setMovieRating] = useState(0);
//   return (
//     <div>
//       <StarRating maxRating={5} color="blue" onSetRating={setMovieRating} />
//       <p> this movie was rated {movieRating} stars</p>
//     </div>
//   );
// }
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating
      maxRating={5}
      messages={["Terrible", "Bad", "Okay", "Good", "Amazin"]}
    />
    <StarRating
      maxRating={10}
      color="red"
      size={24}
      className="test"
      defaultRating={5}
    />
    <Test /> */}

    {/* <StarRating maxRating={6} /> */}
  </React.StrictMode>
);
