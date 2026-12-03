export function generateStudySchedule(courses, profile) {
    const totalHours = Number(profile.studyHours) || 0;
    const today = new Date();
  
    if (totalHours <= 0 || courses.length === 0) {
      return [];
    }
  
    let schedule = courses.map(course => {
      let priority = Number(course.difficulty) || 3;
      let nextAssessment = null;
      let closestDays = Infinity;
  
      course.assessments.forEach(assessment => {
        let due = new Date(assessment.due + "T00:00:00");
        let daysLeft = Math.ceil(
          (due - today) / 86400000
        );
  
        if (daysLeft >= 0 && daysLeft < closestDays) {
          closestDays = daysLeft;
          nextAssessment = assessment;
        }
      });
  
      if (closestDays <= 7) {
        priority += 5;
      } else if (closestDays <= 14) {
        priority += 3;
      }
  
      return {
        ...course,
        priority,
        nextAssessment
      };
    });
  
    let totalPriority = schedule.reduce(
      (sum, course) => sum + course.priority, 0
    );
  
    return schedule.map(course => ({
      ...course,
      hours: Math.round(
        (course.priority / totalPriority) * totalHours * 10
      ) / 10
    }));
  }
  