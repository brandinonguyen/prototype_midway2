import { useState } from "react";
import css from "../styles/myCourses.module.css";

const TYPES = ["Problem set", "Quiz", "Exam", "Essay"];

export default function AddAssessmentForm(props) {
  const [courseId, setCourseId] = useState(props.courses[0].id);
  const [title, setTitle] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [due, setDue] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [hint1, setHint1] = useState("");
  const [hint2, setHint2] = useState("");
  const [hint3, setHint3] = useState("");
  const [error, setError] = useState("");

  function save() {
    if (title === "") {
      setError("Add a title and a due date.");
      return;
    }
    if (due === "") {
      setError("Add a title and a due date.");
      return;
    }
    const hints = [hint1, hint2, hint3].filter((h) => h !== "");
    if (question !== "") {
      if (hints.length === 0) {
        setError("Add at least one hint so the Virtual TA can help with the question.");
        return;
      }
    }

    const course = props.courses.find((c) => c.id === courseId);
    const problems =
      question === ""
        ? []
        : [
            {
              id: "p1",
              title: "Practice question",
              prompt: question,
              check: answer === "" ? "open" : "exact",
              answers: answer === "" ? [] : [answer.toLowerCase()],
              hints: hints,
              hintsUsed: 0,
              solved: false,
              chat: [],
            },
          ];

    props.onSave(courseId, {
      id: `custom-${course.assessments.length + 1}`,
      title: title,
      type: type,
      due: due,
      dueText: due,
      problems: problems,
    });
  }

  return (
    <section className={`${css.panel} ${css.form}`}>
      <h2 className={css.panelTitle}>Add assessment</h2>

      <label className={css.field}>
        Course
        <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
          {props.courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.code}
            </option>
          ))}
        </select>
      </label>
      <label className={css.field}>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Problem Set 10: Monopoly" />
      </label>
      <div className={css.fieldRow}>
        <label className={css.field}>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={css.field}>
          Due date
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        </label>
      </div>

      <p className={css.formNote}>Optional: a practice question for the Virtual TA</p>
      <label className={css.field}>
        Question
        <textarea rows="2" value={question} onChange={(e) => setQuestion(e.target.value)} />
      </label>
      <label className={css.field}>
        Correct answer (leave blank for open-ended questions)
        <input value={answer} onChange={(e) => setAnswer(e.target.value)} />
      </label>
      <label className={css.field}>
        Hint 1
        <input value={hint1} onChange={(e) => setHint1(e.target.value)} />
      </label>
      <label className={css.field}>
        Hint 2
        <input value={hint2} onChange={(e) => setHint2(e.target.value)} />
      </label>
      <label className={css.field}>
        Hint 3
        <input value={hint3} onChange={(e) => setHint3(e.target.value)} />
      </label>

      {error !== "" ? <p className={css.error}>{error}</p> : null}

      <div className={css.formButtons}>
        <button className={css.viewBtn} onClick={props.onCancel}>
          Cancel
        </button>
        <button className={css.primaryBtn} onClick={save}>
          Save assessment
        </button>
      </div>
    </section>
  );
}
