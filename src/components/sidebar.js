import css from "../styles/sidebar.module.css";

const TABS = [
  { page: "home", label: "Home" },
  { page: "courses", label: "My Courses" },
  { page: "profile", label: "My Profile" },
];

export default function Sidebar(props) {
  return (
    <aside className={css.sidebar}>
      <div className={css.logo}>StudyPlan</div>

      <nav className={css.navList}>
        {TABS.map((tab) => (
          <button
            key={tab.page}
            className={props.active === tab.page ? `${css.navBtn} ${css.active}` : css.navBtn}
            onClick={() => props.onNavigate(tab.page)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
