import css from "../styles/myCourses.module.css";

export default function CourseCard(props) {
  const course = props.course;

  const sorted = [...course.assessments].sort((a, b) => (a.due < b.due ? -1 : 1));
  const next = sorted[0];

  return (
    <div className={css.courseCard} style={{ borderLeft: `4px solid ${course.color}` }}>
      <h3 className={css.courseTitle}>{course.code}</h3>
      <p className={css.courseMeta}>
        {next ? `${next.type} ${next.dueText}` : "No upcoming assessments"} &nbsp;|&nbsp; {course.method}
      </p>
      <button className={css.viewBtn} onClick={() => props.onViewCourse(course.id)}>
        View course
      </button>
    </div>
  );
}
