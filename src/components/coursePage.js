import { getStudyRecommendation } from "../util/studyRecommendations";
import css from "../styles/coursePage.module.css";

export default function CoursePage(props) {
  const course = props.course;
  const sorted = [...course.assessments].sort((a, b) => (a.due < b.due ? -1 : 1));

  return (
    <main className={css.main}>
      <button className={css.back} onClick={props.onBack}>
        ← My Courses
      </button>

      <div className={css.header} style={{ borderLeft: `6px solid ${course.color}` }}>
        <p className={css.code}>{course.code}</p>
        <h1 className={css.title}>{course.name}</h1>
        <p className={css.muted}>
          {course.professor} · Study method: {course.method}
        </p>
      </div>

      <div className={css.columns}>
        <section className={css.panel}>
          <h2 className={css.panelTitle}>Assessments</h2>
          {sorted.map((a) => {
            const solved = a.problems.filter((p) => p.solved === true).length;
            return (
              <div key={a.id} className={css.row}>
                <div className={css.rowText}>
                  <strong>{a.title}</strong>
                  <span className={css.muted}>
                    {a.type} · Due {a.dueText}
                  </span>
                </div>
                <span className={css.progress}>
                  {a.problems.length === 0 ? "No practice yet" : `${solved}/${a.problems.length} practice solved`}
                </span>
                <button className={css.studyBtn} onClick={() => props.onOpenAssessment(a.id)}>
                  {a.problems.length === 0 ? "Open" : "Study with Virtual TA"}
                </button>
              </div>
            );
          })}
        </section>

        
        <section className={css.panel}>
          <h2 className={css.panelTitle}>
            Personalized Study Recommendations
          </h2>

          <p>
            {getStudyRecommendation(props.studyProfile, course)}
          </p>

          <h3>Suggested Study Activities</h3>

          {course.assessments.map((assessment) => (
            <div key={assessment.id}>
              <p>
                <strong>{assessment.title}</strong>
              </p>

              <p>
                Assessment Type: {assessment.type}
              </p>

              <p>
                {assessment.type.toLowerCase().includes("exam")
                  ? "Review your notes and complete practice questions."
                  : assessment.type.toLowerCase().includes("essay")
                  ? "Create an outline and review important concepts."
                  : "Review course material and complete practice activities."}
              </p>
            </div>
          ))}
        </section>

        <section className={css.panel}>
          <h2 className={css.panelTitle}>Course Resources</h2>
          <ul className={css.resources}>
            {props.resources.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
