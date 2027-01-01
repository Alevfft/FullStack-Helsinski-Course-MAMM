const Course = ({ lourse }) => {
  const totall = lourse.parts
    .map((part) => part.exercises)
    .reduce((a, b) => a + b, 0);

  return (
    <div>
      <h2>{lourse.name}</h2>
      {lourse.parts.map((lines) => 
       
     
          <div key={lines.id}>
            {" "}
            <p>
              {" "}
              {lines.name} {lines.exercises}
            </p>
          </div>
        
      )}
      <p>
        Total of <strong>{totall}</strong>exercises
      </p>
    </div>
  );
};

const App = () => {
  const courses = [
    {
      name: "Half Stack application development",
      id: 1,
      parts: [
        {
          name: "Fundamentals of React",
          exercises: 10,
          id: 1,
        },
        {
          name: "Using props to pass data",
          exercises: 7,
          id: 2,
        },
        {
          name: "State of a component",
          exercises: 14,
          id: 3,
        },
        {
          name: "Redux",
          exercises: 11,
          id: 4,
        },
      ],
    },
    {
      name: "Node.js",
      id: 2,
      parts: [
        {
          name: "Routing",
          exercises: 3,
          id: 1,
        },
        {
          name: "Middlewares",
          exercises: 7,
          id: 2,
        },
      ],
    },
  ];

  return (
    <div>
      {courses.map( parts =>  <Course key={parts.id} lourse={parts} />)}
      

    </div>
  );
};

export default App;
