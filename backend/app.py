from flask import Flask, request, jsonify
from flask_cors import CORS
import os

from utils.resume_parser import extract_resume_text
from utils.text_cleaner import clean_text
from utils.analyzer import analyze_resume

app = Flask(__name__)
CORS(app)

# ----- Uploads folder (Windows-safe) -----
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

if not os.path.isdir(UPLOAD_FOLDER):
    os.mkdir(UPLOAD_FOLDER)

# ----- Health check route -----
@app.route("/favicon.ico")
def favicon():
    return "", 204

# ----- Analyze route -----
@app.route("/analyze", methods=["POST"])
def analyze():
    resume = request.files.get("resume")
    job_descs = request.form.getlist("job_description")

    # Remove empty job descriptions
    job_descs = [jd for jd in job_descs if jd.strip()]

    if not resume or not job_descs:
        return jsonify({"error": "Missing resume or job description"}), 400

    # Save resume
    file_path = os.path.join(UPLOAD_FOLDER, resume.filename)
    resume.save(file_path)

    # Process resume
    resume_text = extract_resume_text(file_path)
    clean_resume = clean_text(resume_text)

    results = []

    for jd in job_descs:
        clean_jd = clean_text(jd)
        result = analyze_resume(clean_resume, clean_jd)
        results.append(result)

    return jsonify({
        "results": results
    })


if __name__ == "__main__":
    app.run(debug=True)
