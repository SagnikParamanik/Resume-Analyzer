import React, { useState } from "react";
import Result from "./Result";

function ResumeForm() {
  const [resume, setResume] = useState(null);
  const [jobDescs, setJobDescs] = useState([""]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume || jobDescs.every((jd) => jd.trim() === "")) {
      alert("Please upload resume and add at least one job description");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    // Backend currently supports single JD
   jobDescs.forEach((jd) => {
  if (jd.trim() !== "") {
    formData.append("job_description", jd);
  }
});


    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Backend error");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze resume. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        {/* Resume Upload */}
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => setResume(e.target.files[0])}
        />

        {/* Job Descriptions */}
        {jobDescs.map((jd, index) => (
          <div key={index} className="jd-wrapper">
            <textarea
              placeholder={`Paste Job Description ${index + 1}`}
              value={jd}
              onChange={(e) => {
                const updated = [...jobDescs];
                updated[index] = e.target.value;
                setJobDescs(updated);
              }}
            />

            {jobDescs.length > 1 && (
              <button
                type="button"
                className="delete-btn"
                onClick={() => {
                  const updated = jobDescs.filter((_, i) => i !== index);
                  setJobDescs(updated);
                }}
              >
                ❌ Remove
              </button>
            )}
          </div>
        ))}

        {/* Add JD Button */}
        <button
          type="button"
          onClick={() => setJobDescs([...jobDescs, ""])}
        >
          + Add Another Job Description
        </button>

        {/* Submit Button */}
        <button type="submit">
          {loading ? "Analyzing Resume..." : "Analyze Resume"}
        </button>
      </form>

      {/* Result */}
      {result && <Result data={result} />}
    </>
  );
}

export default ResumeForm;
