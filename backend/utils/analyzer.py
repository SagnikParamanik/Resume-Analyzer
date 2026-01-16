from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def score_level(score):
    if score < 40:
        return "Low Match"
    elif score < 70:
        return "Medium Match"
    return "High Match"


def generate_tips(score, missing_skills):
    tips = []

    if score < 40:
        tips.append("Add more job-specific keywords from the job description.")

    if len(missing_skills) > 5:
        tips.append("Include a dedicated Skills section with relevant technologies.")

    tips.append("Use clear bullet points instead of long paragraphs.")
    tips.append("Avoid tables, images, and icons to remain ATS-friendly.")

    return tips


def analyze_resume(resume_text, jd_text):
    vectorizer = TfidfVectorizer()
    vectors = vectorizer.fit_transform([resume_text, jd_text])

    similarity = cosine_similarity(vectors[0], vectors[1])[0][0]
    score = round(similarity * 100, 2)

    resume_words = set(resume_text.split())
    jd_words = set(jd_text.split())

    matched = sorted(list(resume_words & jd_words))
    missing = sorted(list(jd_words - resume_words))

    return {
        "score": score,
        "level": score_level(score),
        "matched_skills": matched[:15],
        "missing_skills": missing[:15],
        "tips": generate_tips(score, missing),
    }
