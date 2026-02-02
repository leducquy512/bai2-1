import React from "react";
import "./Subjectlist.css";
    function Subjectlist(props) {
    return (
        <div className="subject-container">
            <h2 className="subject-title">  </h2>
            <ul className="subject-list">
                { props.Subjectlist.map((subject, index) =>(
                    <li className="subject-item"key={index}>
                        {subject}
                        </li>
                        
                      ))}
                 </ul>
        </div>
    )
        
}
export default Subjectlist;