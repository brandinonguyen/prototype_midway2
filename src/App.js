import { useState } from "react";
import store from "./data/initialStore.json";
import Sidebar from "./components/sidebar";
import MyCourses from "./components/myCourses";
import Dashboard from "./components/dashboard";
import Profile from "./components/profile";
import CoursePage from "./components/coursePage";
import TutorPage from "./components/tutorPage";
import "./styles.css";


export default function App() {
  const [page, setPage] = useState("courses");
  const [courseId, setCourseId] = useState(null);
  const [assessmentId, setAssessmentId] = useState(null);
  const [courses, setCourses] = useState(store.courses);

  const [studyProfile, setStudyProfile] = useState(() => {
    return JSON.parse(localStorage.getItem("studyProfile") || "{}");
  });

  function saveStudyProfile(profile) {
    setStudyProfile(profile);
    localStorage.setItem("studyProfile", JSON.stringify(profile));
  }


  const course = courses.find((c) => c.id === courseId);
  const assessment = course !== undefined ? course.assessments.find((a) => a.id === assessmentId) : undefined;
  let shownPage = page;
  if (page === "course") {
    shownPage = course !== undefined ? "course" : "courses";
  }
  if (page === "tutor") {
    shownPage = assessment !== undefined ? "tutor" : "courses";
  }

  function openCourse(id) {
    setCourseId(id);
    setPage("course");
  }

  function openAssessment(cId, aId) {
    setCourseId(cId);
    setAssessmentId(aId);
    setPage("tutor");
  }

  function updateProblem(newProblem) {
    setCourses(
      courses.map((c) =>
        c.id !== courseId
          ? c
          : {
              ...c,
              assessments: c.assessments.map((a) =>
                a.id !== assessmentId
                  ? a
                  : { ...a, problems: a.problems.map((p) => (p.id === newProblem.id ? newProblem : p)) }
              ),
            }
      )
    );
  }

  function addAssessment(cId, newAssessment) {
    setCourses(
      courses.map((c) => (c.id === cId ? { ...c, assessments: [...c.assessments, newAssessment] } : c))
    );
  }

  let content;
  if (shownPage === "home") {
    content = (
      <Dashboard
        student={store.student}
        courses={courses}
        studyProfile={studyProfile}
        onSelectCourse={openCourse}
        onOpenAssessment={openAssessment}
      />
    );
  } else if (shownPage === "profile") {
    content = (
      <Profile
        student={store.student}
        courses={courses}
        studyProfile={studyProfile}
        onSaveProfile={saveStudyProfile}
      />
    );
  } else if (shownPage === "course") {
    content = (
      <CoursePage
        course={course}
        resources={store.resources}
        onBack={() => setPage("courses")}
        onOpenAssessment={(aId) => openAssessment(course.id, aId)}
        studyProfile={studyProfile}
      />
    );
  } else if (shownPage === "tutor") {
    content = (
      <TutorPage
        key={`${course.id}-${assessment.id}`}
        student={store.student}
        course={course}
        assessment={assessment}
        onUpdateProblem={updateProblem}
        onBack={() => setPage("course")}
      />
    );
  } else {
    content = (
      <MyCourses
        courses={courses}
        resources={store.resources}
        onViewCourse={openCourse}
        onAddAssessment={addAssessment}
      />
    );
  }

  let activeTab = shownPage;
  if (shownPage === "course") {
    activeTab = "courses";
  }
  if (shownPage === "tutor") {
    activeTab = "courses";
  }

  return (
    <div className="App">
      <Sidebar active={activeTab} onNavigate={(newPage) => setPage(newPage)} />
      {content}
    </div>
  );
}

