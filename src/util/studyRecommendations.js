
export function getStudyRecommendation(profile, course) {
    let method = profile.studyMethod || course.method;
    let hours = Number(profile.studyHours) || 10;
    let challenges = (profile.challenges || "").toLowerCase();
  
    let recommendation = "";
  
    // Recommend a study method
    recommendation = "Recommended method: " + method + ".";
  
    // Adjust based on challenges
    if (challenges.includes("procrastination")) {
      recommendation +=
        " Break your studying into short 25-minute sessions.";
    }
  
    if (challenges.includes("memorization")) {
      recommendation +=
        " Use flashcards and review material repeatedly.";
    }
  
    if (challenges.includes("distraction")) {
      recommendation +=
        " Study in a quiet environment without your phone.";
    }
  
    if (challenges.includes("time management")) {
      recommendation +=
        " Set specific times for each study session.";
    }
  
    return recommendation;
  }
  