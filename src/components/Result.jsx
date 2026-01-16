import React from "react";

function Result({ data }) {
  if (!data || !Array.isArray(data.results) || data.results.length === 0) {
    return null;
  }

  return (
    <div className="result">
      {data.results.map((result, idx) => (
        <div key={idx} className="result-block">
          <h2>Job Description {idx + 1}</h2>

          <h3 className="score">
            ATS Score: {result.score}%{" "}
            <span className="level">({result.level})</span>
          </h3>

          <div className="lists">
            <div>
              <h4>Matched Skills</h4>
              <ul>
                {Array.isArray(result.matched_skills) &&
                result.matched_skills.length > 0 ? (
                  result.matched_skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))
                ) : (
                  <li>No matched skills found</li>
                )}
              </ul>
            </div>

            <div>
              <h4>Missing Skills</h4>
              <ul>
                {Array.isArray(result.missing_skills) &&
                result.missing_skills.length > 0 ? (
                  result.missing_skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))
                ) : (
                  <li>No missing skills 🎉</li>
                )}
              </ul>
            </div>
          </div>

          <div className="tips">
            <h4>Resume Improvement Tips</h4>
            <ul>
              {Array.isArray(result.tips) && result.tips.length > 0 ? (
                result.tips.map((tip, i) => <li key={i}>{tip}</li>)
              ) : (
                <li>No tips available</li>
              )}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Result;
