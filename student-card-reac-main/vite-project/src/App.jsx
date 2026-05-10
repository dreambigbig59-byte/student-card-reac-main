import React from "react";
import StudentCard from "./props";
function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-centre mt-4">Student ID Cards</h1>
      <div className="d-flex justify-content-centre flex-wrap">
      <StudentCard
        name="ali"
         course="js"
         roll="101"
        />
       
       <StudentCard
        name="Waqas"
         course="html"
         roll="102"
        />
        <StudentCard
        name="sara"
         course="css"
         roll="103"
        />

      </div>
    </div>

  );

}
export default App