import { useState } from "react";
import css from "../styles/tutor.module.css";
import ProblemPanel from "./problemPanel";
import ChatPanel from "./chatPanel";
import { greeting, replyToStudent, isCorrect } from "../util/virtualTA";

export default function TutorPage(props) {
  const problems = props.assessment.problems;
  const firstOpen = problems.find((p) => p.solved === false);
  const [problemId, setProblemId] = useState(
    firstOpen !== undefined ? firstOpen.id : problems.length > 0 ? problems[0].id : null
  );
  const [feedback, setFeedback] = useState("");

  const problem = problems.find((p) => p.id === problemId);

  if (problem === undefined) {
    return (
      <main className={css.emptyPage}>
        <button className={css.back} onClick={props.onBack}>
          ← {props.course.code}
        </button>
        <section className={css.emptyCard}>
          <h1>{props.assessment.title}</h1>
          <p>Due {props.assessment.dueText}</p>
          <p className={css.muted}>
            No practice problems have been added for this assessment yet. Once your instructor or study group adds
            them, the Virtual TA will guide you through each one step by step.
          </p>
        </section>
      </main>
    );
  }

  const messages = problem.chat.length > 0 ? problem.chat : [greeting(props.student.firstName)];

  function sendMessage(text) {
    const reply = replyToStudent(problem, text);
    const unlockedHint = reply.label !== undefined;
    props.onUpdateProblem({
      ...problem,
      hintsUsed: unlockedHint ? problem.hintsUsed + 1 : problem.hintsUsed,
      chat: [...messages, { from: "student", text: text }, reply],
    });
  }

  function checkAnswer(answer) {
    const correct = isCorrect(problem, answer);
    const reply = correct
      ? { from: "ta", tone: "good", text: `Correct! You solved it using ${problem.hintsUsed} hint(s). Nice work.` }
      : { from: "ta", tone: "warn", text: "Not quite. Tell me how you got that answer and I'll point you to the step to recheck." };
    props.onUpdateProblem({
      ...problem,
      solved: correct,
      chat: [...messages, { from: "student", text: `My answer: ${answer}` }, reply],
    });
    setFeedback(correct ? "" : reply.text);
  }

  function markDone() {
    props.onUpdateProblem({
      ...problem,
      solved: true,
      chat: [...messages, { from: "ta", tone: "good", text: "Nice work. Bring this draft to your next step." }],
    });
  }

  return (
    <main className={css.layout}>
      <aside className={css.sidebar}>
        <button className={css.back} onClick={props.onBack}>
          ← {props.course.code}
        </button>
        <h1 className={css.assessmentTitle}>{props.assessment.title}</h1>
        <p className={css.muted}>Due {props.assessment.dueText}</p>

        <p className={css.listTitle}>Practice problems</p>
        {problems.map((p, index) => (
          <button
            key={p.id}
            className={p.id === problemId ? `${css.problemBtn} ${css.problemBtnOn}` : css.problemBtn}
            onClick={() => {
              setProblemId(p.id);
              setFeedback("");
            }}
          >
            <span className={p.solved ? `${css.status} ${css.statusDone}` : css.status}>
              {p.solved ? "✓" : index + 1}
            </span>
            {p.title}
          </button>
        ))}
      </aside>

      <ProblemPanel
        key={problem.id}
        problem={problem}
        feedback={feedback}
        onCheck={checkAnswer}
        onMarkDone={markDone}
      />

      <ChatPanel messages={messages} solved={problem.solved} onSend={sendMessage} />
    </main>
  );
}
