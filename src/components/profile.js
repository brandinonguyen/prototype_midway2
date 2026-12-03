import { useState } from "react";
import css from "../styles/profile.module.css";
import { countSolved, countHints } from "../util/virtualTA";

export default function Profile(props) {
  const student = props.student;

  const saved = JSON.parse(localStorage.getItem("studyProfile") || "{}");

  const [strengths, setStrengths] = useState(saved.strengths || "");
  const [challenges, setChallenges] = useState(saved.challenges || "");
  const [studyMethod, setStudyMethod] = useState(saved.studyMethod || "");
  const [studyHours, setStudyHours] = useState(saved.studyHours || "");

  return (
    <main className={css.main}>
      <h1 className={css.pageTitle}>My Profile</h1>

      <div className={css.columns}>
        <section className={css.panel}>
          <div className={css.avatar}>{student.initials}</div>
          <h2 className={css.name}>{student.name}</h2>
          <p className={css.muted}>
            {student.school} · {student.year}
          </p>
          <div className={css.details}>
            <span className={css.detailLabel}>Major</span>
            <span>{student.major}</span>
            <span className={css.detailLabel}>Term</span>
            <span>{student.term}</span>
            <span className={css.detailLabel}>Email</span>
            <span>{student.email}</span>
          </div>
        </section>
        <div className={css.panel}>
          <h2>My Study Profile</h2>

          <p>Study Strengths:</p>
          <input
            value={strengths}
            onChange={(e) => setStrengths(e.target.value)}
            placeholder="Ex: Memorization, organization"
          />

          <p>Study Challenges:</p>
          <input
            value={challenges}
            onChange={(e) => setChallenges(e.target.value)}
            placeholder="Ex: Procrastination"
          />

          <p>Preferred Study Method:</p>
          <select
            value={studyMethod}
            onChange={(e) => setStudyMethod(e.target.value)}
          >
            <option value="">Select a method</option>
            <option>Practice Problems</option>
            <option>Flashcards</option>
            <option>Reading Notes</option>
            <option>Practice Quizzes</option>
            <option>Study Groups</option>
          </select>

          <p>Study Hours Per Week:</p>
          <input
            type="number"
            value={studyHours}
            onChange={(e) => setStudyHours(e.target.value)}
            placeholder="Ex: 10"
          />

          
          <button onClick={() => {
            props.onSaveProfile({
              strengths,
              challenges,
              studyMethod,
              studyHours
            });

            alert("Study Profile Saved!");
          }}>
            Save Profile
          </button>

        </div>



        <div className={css.rightStack}>
          <section className={css.panel}>
            <h2 className={css.panelTitle}>Study methods by course</h2>
            {props.courses.map((course) => (
              <div key={course.id} className={css.methodRow}>
                <span className={css.dot} style={{ backgroundColor: course.color }} />
                <span className={css.methodCourse}>{course.code}</span>
                <span className={css.methodName}>{course.method}</span>
              </div>
            ))}
          </section>

          <section className={css.panel}>
            <h2 className={css.panelTitle}>Virtual TA settings</h2>
            <div className={css.settingRow}>
              <span>Ask me to show an attempt before giving a hint</span>
              <span className={css.on}>On</span>
            </div>
            <div className={css.settingRow}>
              <span>Give hints one at a time</span>
              <span className={css.on}>On</span>
            </div>
            <div className={css.settingRow}>
              <span>Show full solutions</span>
              <span className={css.off}>Never</span>
            </div>
          </section>

          <section className={css.panel}>
            <h2 className={css.panelTitle}>Progress this term</h2>
            <div className={css.statRow}>
              <div>
                <strong>{countSolved(props.courses)}</strong>
                <span>problems solved</span>
              </div>
              <div>
                <strong>{countHints(props.courses)}</strong>
                <span>hints used</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
