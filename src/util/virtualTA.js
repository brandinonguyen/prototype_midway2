export function greeting(studentName) {
  return {
    from: "ta",
    text: `Hi ${studentName}! What have you tried so far on this one? Type your first step or where you got stuck.`,
  };
}

export function replyToStudent(problem, message) {
  const lower = message.toLowerCase();
  const total = problem.hints.length;

  if (problem.solved === true) {
    return { from: "ta", text: "You already finished this one. Pick another problem from the list." };
  }

  if (lower.includes("the answer")) {
    return {
      from: "ta",
      text: "I can't give you the answer, but I can help you get there. Tell me the last step you're sure about.",
    };
  }

  if (message.length < 12) {
    return {
      from: "ta",
      text: "Before I give a hint, show me your thinking: a step you tried, a formula you think applies, or where you're stuck.",
    };
  }

  if (problem.hintsUsed >= total) {
    return {
      from: "ta",
      text: "You've unlocked every hint. Work through them in order, then check your answer.",
    };
  }

  return {
    from: "ta",
    label: `Hint ${problem.hintsUsed + 1} of ${total}`,
    text: problem.hints[problem.hintsUsed],
  };
}

export function isCorrect(problem, answer) {
  const given = answer.toLowerCase();
  let match;
  if (problem.check === "keyword") {
    match = problem.answers.find((a) => given.includes(a));
  } else {
    match = problem.answers.find((a) => a === given);
  }
  return match !== undefined;
}

export function countSolved(courses) {
  return courses.reduce(
    (total, course) =>
      total +
      course.assessments.reduce(
        (sum, a) => sum + a.problems.filter((p) => p.solved === true).length,
        0
      ),
    0
  );
}

export function countHints(courses) {
  return courses.reduce(
    (total, course) =>
      total +
      course.assessments.reduce(
        (sum, a) => sum + a.problems.reduce((s, p) => s + p.hintsUsed, 0),
        0
      ),
    0
  );
}

export function upcoming(courses) {
  const all = courses.reduce(
    (list, course) => [...list, ...course.assessments.map((a) => ({ ...a, course: course }))],
    []
  );
  return all.sort((a, b) => (a.due < b.due ? -1 : 1));
}
