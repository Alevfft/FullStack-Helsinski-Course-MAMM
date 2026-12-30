import { useState } from "react";

const Votes = ({ positionVote }) => {
  return (
    <div>
      <p>has {positionVote} votes</p>
    </div>
  );
};
const Anecdote = ({ position, anecdotes }) => {
  return (
    <div>
      <p>{anecdotes[position]}</p>
    </div>
  );
};


const App = () => {
  const anecdotes = [
    "If it hurts, do it more often.",
    "Adding manpower to a late software project makes it later!",
    "The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Premature optimization is the root of all evil.",
    "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
    "The only way to go fast, is to go well.",
  ];

  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0));
  const [selected, setSelected] = useState(0);
  const random = () => {
    setSelected(Math.floor(Math.random() * anecdotes.length));
  };
  const vote = () => {
    const copy = [...votes];
    copy[selected] += 1;
    setVotes(copy);
  };
  const mostVotes = () => {
    const mostVoted = votes.indexOf(Math.max(...votes));
    return mostVoted;
  };

  return (
    <div>
      <h2>Anecdote of the day</h2>
      <Anecdote position={selected} anecdotes={anecdotes} />
      <Votes positionVote={votes[selected]} />
      <h2>Anecdote with most votes</h2>
      <Anecdote position={mostVotes()} anecdotes={anecdotes} />
      <Votes positionVote={votes[mostVotes()]} />
      <hr></hr>
      <button onClick={random}>next anecdote</button>
      <button onClick={vote}>vote anecdote</button>
      <p>Anecdote {selected + 1 }</p>
    </div>
  );
};

export default App;
