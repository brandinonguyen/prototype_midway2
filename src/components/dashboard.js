import { getStudyRecommendation } from "../util/studyRecommendations";
import css from "../styles/dashboard.module.css";
import { upcoming, countSolved, countHints } from "../util/virtualTA";
import { generateStudySchedule } from "../util/studySchedule";

export default function Dashboard(props) {
  const next = upcoming(props.courses).filter((a, index) => index < 4);
  const profile = props.studyProfile;
  const weeklySchedule = generateStudySchedule(
    props.courses,
    props.studyProfile
  );

  return (
    <main className={css.container}>
      <div className={css.header}>
        <p className={css.subtitle}>STUDENT DASHBOARD</p>
        <h1 className={css.title}>Welcome back, {props.student.firstName}</h1>
      </div>

      <div className={css.stats}>
        <div className={css.stat}>
          <strong>{upcoming(props.courses).length}</strong>
          <span>upcoming assessments</span>
        </div>
        <div className={css.stat}>
          <strong>{countSolved(props.courses)}</strong>
          <span>practice problems solved</span>
        </div>
        <div className={css.stat}>
          <strong>{countHints(props.courses)}</strong>
          <span>hints used</span>
        </div>
      </div>

      <h2 className={css.sectionTitle}>Up next</h2>
      <div className={css.upNext}>
        {next.map((a) => (
          <div key={`${a.course.id}-${a.id}`} className={css.upNextRow}>
            <span className={css.dot} style={{ backgroundColor: a.course.color }} />
            <div className={css.upNextText}>
              <strong>{a.title}</strong>
              <span>
                {a.course.code} · Due {a.dueText}
              </span>
            </div>
            <button className={css.studyBtn} onClick={() => props.onOpenAssessment(a.course.id, a.id)}>
              Study with Virtual TA
            </button>
          </div>
        ))}
      </div>

      <div className={css.studyGrid}>
        <div>
          <h2 className={css.sectionTitle}>My Personalized Study Plan</h2>

          <div className={css.studyPlanCard}>
            <div className={css.studyPreferences}>
              <p>
                <strong>Preferred Method:</strong>{" "}
                {profile.studyMethod || "Not selected"}
              </p>

              <p>
                <strong>Weekly Study Hours:</strong>{" "}
                {profile.studyHours || "Not entered"}
              </p>
            </div>

            <h3>Recommended Study Strategies</h3>

            <div className={css.recommendationList}>
              {props.courses.map((course) => (
                <div key={course.id} className={css.recommendation}>
                  <strong>{course.name}</strong>
                  <p>{getStudyRecommendation(profile, course)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className={css.sectionTitle}>
            Weekly Study Schedule
          </h2>

          <div className={css.studyPlanCard}>
            {weeklySchedule.length === 0 ? (
              <p>
                Enter your study hours in My Profile
                to generate a schedule.
              </p>
            ) : (
              weeklySchedule.map(course => (
                <div key={course.id} className={css.scheduleRow}>
                  <strong>{course.name}</strong>

                  <p>Study Time: {course.hours} hours</p>

                  <p>Difficulty: {course.difficulty || 3}/5</p>

                  <p>Study Method: {course.method}</p>

                  {course.nextAssessment && (
                    <p>
                      Upcoming: {course.nextAssessment.title}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>


      <h2 className={css.sectionTitle}>My Courses – {props.student.term}</h2>
      <div className={css.grid}>
        {props.courses.map((course) => (
          <div key={course.id} className={css.card} style={{ borderTop: `4px solid ${course.color}` }}>
            <div className={css.cardTop}>
              <span className={css.badge}>{course.code}</span>
              <button className={css.linkBtn} onClick={() => props.onSelectCourse(course.id)}>
                View
              </button>
            </div>
            <h3 className={css.courseTitle}>{course.name}</h3>
            <p className={css.profName}>{course.professor}</p>
            <div className={css.cardFooter}>
              {course.assessments.length} {course.assessments.length === 1 ? "assessment" : "assessments"} · Study method: {course.method}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
