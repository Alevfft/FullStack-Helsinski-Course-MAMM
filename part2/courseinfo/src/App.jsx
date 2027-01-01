const Course = ({course}) => {
  
  let total = 0

  course.parts.forEach(element => {
    total += element.exercises
    
  })

  return(
  <div>
    <h1>{course.name}</h1>
    {course.parts.map( lines =>  <div key={lines.id} >  <p> {lines.name} {lines.exercises}</p></div> )}
    <p>Total of <strong>{total}</strong>exercises</p>
  </div>
  
  
)}


const App = () => {
  const course = {
    id: 1,
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10,
        id: 1
      },
      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2
      },
      {
        name: 'State of a component',
        exercises: 14,
        id: 3
      }
    ]
  }

  return <Course course={course} />
}

export default App