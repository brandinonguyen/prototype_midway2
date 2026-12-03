import { useState } from "react";
import css from "../styles/myCourses.module.css";
import CourseCard from "./courseCard";
import AddAssessmentForm from "./addAssessmentForm";

export default function MyCourses(props) {
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");

  return (
    <main className={css.main}>
      <h1 className={css.pageTitle}>My Courses</h1>

      <div className={css.columns}>
        <section className={css.panel}>
          <h2 className={css.panelTitle}>Enrolled Courses</h2>
          <div className={css.courseList}>
            {props.courses.map((course) => (
              <CourseCard key={course.id} course={course} onViewCourse={props.onViewCourse} />
            ))}
          </div>
        </section>

        <div className={css.rightStack}>
          <section className={css.panel}>
            <h2 className={css.panelTitle}>Course Setup</h2>
            <div className={css.setupList}>
              <button className={css.setupBtn}>Upload syllabus</button>
              <button className={css.setupBtn}>Upload rubric</button>
              <button
                className={css.setupBtn}
                onClick={() => {
                  setShowForm(true);
                  setNotice("");
                }}
              >
                Add assessment manually
              </button>
            </div>
            {notice !== "" ? <p className={css.notice}>{notice}</p> : null}
          </section>

          {showForm ? (
            <AddAssessmentForm
              courses={props.courses}
              onSave={(courseId, assessment) => {
                props.onAddAssessment(courseId, assessment);
                setShowForm(false);
                setNotice(`Added "${assessment.title}". Open the course to see it.`);
              }}
              onCancel={() => setShowForm(false)}
            />
          ) : null}

          <section className={css.panel}>
            <h2 className={css.panelTitle}>Course Resources</h2>
            <div className={css.resourceList}>
              {props.resources.map((item, index) => (
                <label key={index} className={css.checkboxRow}>
                  <input type="checkbox" defaultChecked={index === 0} />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
