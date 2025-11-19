from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz  # PyMuPDF for PDF reading
import docx
import json
import os

app = Flask(__name__)
CORS(app)

# ---------------------------------------------
# Load your local skills dataset
# ---------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SKILLS_PATH = os.path.join(BASE_DIR, "../data/skills_data.json")

# Load JSON data
with open(SKILLS_PATH, "r") as f:
    skills_data = json.load(f)


# ---------------------------------------------
# Utility Functions
# ---------------------------------------------

def extract_text_from_pdf(file_path):
    """Extract text from a PDF file"""
    text = ""
    doc = fitz.open(file_path)
    for page in doc:
        text += page.get_text()
    return text


def extract_text_from_docx(file_path):
    """Extract text from a Word document"""
    doc = docx.Document(file_path)
    return "\n".join([para.text for para in doc.paragraphs])


# ---------------------------------------------
# Main ATS Analyzer Route
# ---------------------------------------------
@app.route("/analyze", methods=["POST"])
def analyze_resume():
    """Analyze resume vs job description and return ATS score"""
    if "resume" not in request.files:
        return jsonify({"error": "No resume uploaded"}), 400

    resume = request.files["resume"]
    job_desc = request.form.get("jobDescription", "")

    # Create upload directory
    upload_dir = os.path.join(BASE_DIR, "uploads")
    os.makedirs(upload_dir, exist_ok=True)
    upload_path = os.path.join(upload_dir, resume.filename)
    resume.save(upload_path)

    # Extract text based on file type
    if resume.filename.endswith(".pdf"):
        resume_text = extract_text_from_pdf(upload_path)
    elif resume.filename.endswith(".docx"):
        resume_text = extract_text_from_docx(upload_path)
    else:
        return jsonify({"error": "Unsupported file format"}), 400

    resume_text_lower = resume_text.lower()
    jd_lower = job_desc.lower()

    # ---------------------------------------------
    # Step 1: Identify the best domain from the job description
    # ---------------------------------------------
    domain_scores = {}
    for domain, data in skills_data.items():
        match_count = sum(1 for kw in data["keywords"] if kw in jd_lower)
        domain_scores[domain] = match_count

    # Get best-matched domain
    best_domain = max(domain_scores, key=domain_scores.get)

    # ---------------------------------------------
    # Step 2: Compare resume text against domain skill keywords
    # ---------------------------------------------
    job_keywords = skills_data[best_domain]["keywords"]
    matched_keywords = [kw for kw in job_keywords if kw in resume_text_lower]
    missing_skills = [kw for kw in job_keywords if kw not in resume_text_lower]

    ats_score = (len(matched_keywords) / len(job_keywords)) * 100

    # ---------------------------------------------
    # Step 3: Create suggestions based on missing skills
    # ---------------------------------------------
    suggestions = []
    if ats_score < 50:
        suggestions.append("Try adding more domain-specific skills to your resume.")
    if len(missing_skills) > 0:
        suggestions.append("Consider learning or highlighting these skills: " + ", ".join(missing_skills[:5]))
    if ats_score >= 80:
        suggestions.append("Your resume matches the job description very well!")

    # ---------------------------------------------
    # Step 4: Return structured JSON
    # ---------------------------------------------
    result = {
        "ats_score": round(ats_score, 2),
        "domain": best_domain,
        "matched_keywords": matched_keywords,
        "missing_skills": missing_skills,
        "suggestions": suggestions
    }

    return jsonify(result)


# ---------------------------------------------
# Run Flask App
# ---------------------------------------------
if __name__ == "__main__":
    app.run(port=5000, debug=True)
