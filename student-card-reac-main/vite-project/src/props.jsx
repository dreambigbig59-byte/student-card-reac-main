import React from "react";
function StudentCard(props) {
    return (
        <div className="card m-3" style={{width: "18rem",height:"18rem"}}>
            <div className="card-body" style={{background:""}}>
                <h5 className="card-title">{props.name}</h5>
                <h6 className="card-subtitle  mb-2 text-muted">
                    Course:  {props.course}
                </h6>
                <p className="card-text"> Roll No: {props.roll}</p>


            </div>
        </div>
    );
}

export default StudentCard;