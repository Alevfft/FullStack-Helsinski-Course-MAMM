import { useState } from "react";

const Button = ({ text, onClick }) => <button onClick={onClick}>{text}</button>;

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
 
  const states = {
    text: ["good", "neutral", "bad"],
  };

  return (
    <div>
      <h1>give feedback</h1>
      <Button
        text={states.text[0]}
        onClick={() => {setGood(good + 1);}}
      />
      <Button
        text={states.text[1]}
        onClick={() => {
          setNeutral(neutral + 1);
        }}
      />
      <Button
        text={states.text[2]}
        onClick={() => {
          setBad(bad + 1);
        }}
    
      />

    <h2>statistics</h2>

      <p>Good: {good}</p>
      <p>Neutral: {neutral}</p>
      <p>Bad: {bad}</p>
    </div>
  );
};

export default App;
