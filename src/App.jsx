import './App.css';
import { useState } from "react";

const PLAYERX = "Player 1 - Xs";
const PLAYER0 = "Player 2 - 0s";

function App() {
  const [turn, setTurn] = useState(PLAYERX);
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ]);

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      <header className="myheader">Turn of {turn}</header>
      <div>
        {values.map((rowValues, rowIndex) => {
          let row = rowValues.map((value, columnIndex) => {
            return <button key={columnIndex}>{value}</button>;
          });
          return <div key={rowIndex}>{row}</div>;
        })}
      </div>
    </div>
  );
}

export default App;