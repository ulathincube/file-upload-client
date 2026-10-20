import styles from "./GridFolder.module.css";
import { Link } from "react-router";

function GridFolder({ text }) {
  return (
    <article className={styles.wrapper}>
      <Link to={`/uploads/${text}`} className={styles.link}>
        <span className={styles.box}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.icon}
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
          </svg>
        </span>
        <span className={styles.text}>{text}</span>
      </Link>
    </article>
  );
}

export default GridFolder;
