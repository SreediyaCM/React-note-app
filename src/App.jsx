import { useState } from "react";
import './App.css'
import logo from './assets/logo.png';

function App() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  return (
    <div className="first">
      <div className="head">
        <img src={logo} />
        <h1><b>NOTE APP</b></h1>
      </div><br />
      <div className="lab">
        <label >Type your Note Here:</label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
        /> <br />
  
        <button className="addbtn"
          onClick={() => {
            setNotes([...notes, text]);
            setText("");
          }}
        >
          Add
        </button>
      </div>

      {notes.map((n, i) => (
        <div key={i}>
          <p>{n}</p>

          <button
            onClick={() => {
              setNotes(notes.filter((_, index) => index !== i));
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
