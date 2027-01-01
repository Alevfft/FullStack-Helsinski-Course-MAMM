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

export default Course;