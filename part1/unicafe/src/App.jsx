import { useState } from "react";

const Button = ({ text, onClick }) => <button onClick={onClick}>{text}</button>;

const StatisticLine = ({ text, value }) => {
  return (
    <>
      <tr>
        <td>{text}</td> 
        <td>{value}</td>
      </tr>
    </>
  );
};

const Statistics = ({ states, good, neutral, bad, votes, sumatory }) => {
  if (sumatory === 0) {
    return (
      <div>
        <p>No feedback given</p>
      </div>
    );
  }
  return (
    <div>
      <table>
        <tbody>
          <StatisticLine text={states.text[0]} value={good} />
          <StatisticLine text={states.text[1]} value={neutral} />
          <StatisticLine text={states.text[2]} value={bad} />
          <StatisticLine text="all" value={sumatory} />
          <StatisticLine text="average" value={votes / sumatory} />
          <StatisticLine
            text="positive"
            value={(good / sumatory) * 100 + " %"}
          />
        </tbody>
      </table>
    </div>
  );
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
      <h2>Statistics</h2>
      <Statistics
        states={states}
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
