import { useState } from "react";

const Button = ({ text, onClick }) => <button onClick={onClick}>{text}</button>;

const Statistics = ({ good, neutral, bad, votes, sumatory }) => {
  if (sumatory === 0) {
    return (
      <div>
        <h2>Statistics</h2>
        <p>No feedback given</p>
      </div>
    );
  }
  return(
    <div>
    <h2>Statistics</h2>
    <p>Good: {good}</p>
    <p>Neutral: {neutral}</p>
    <p>Bad: {bad}</p>
    <br></br>
    <p>Sumatory: {sumatory}</p>
    <p>Average: {votes / sumatory}</p>
    <p>Positive: {(good / sumatory) * 100}%</p>
  </div>
  )
  
};

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const [sumatory, setSumatory] = useState(0);
  const [votes, setVotes] = useState(0);

  const states = {
    text: ["good", "neutral", "bad"],
  };

  return (
    <div>
      <h1>give feedback</h1>
      <Button
        text={states.text[0]}
        onClick={() => {
          setGood(good + 1);
          setSumatory(sumatory + 1);
          setVotes(votes + 1);
        }}
      />
      <Button
        text={states.text[1]}
        onClick={() => {
          setNeutral(neutral + 1);
          setSumatory(sumatory + 1);
        }}
      />
      <Button
        text={states.text[2]}
        onClick={() => {
          setBad(bad + 1);
          setSumatory(sumatory + 1);
          setVotes(votes - 1);
        }}
      />

      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        votes={votes}
        sumatory={sumatory}
      />
    </div>
  );
};

export default App;
