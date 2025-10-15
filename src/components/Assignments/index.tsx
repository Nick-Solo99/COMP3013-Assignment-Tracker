import { Assignment } from "../Assignment";
import { assignment } from "../../helpers/assignmentHelpers"
import styles from "./assignments.module.css";

type Props = {
    assignments: assignment[];
    deleteAssignment: (id: string) => void;
    toggleComplete: (id: string) => void;
}

export function Assignments({ assignments, deleteAssignment, toggleComplete}: Props) {

  return (
    <section className={styles.assignments}>
      <header className={styles.header}>
        <div>
          <p>Created Assignments</p>
          <span>{assignments.length}</span>
        </div>

        <div>
          <p className={styles.textPurple}>Completed Assignments</p>
          <span>{assignments.filter(a => a.completed).length} of {assignments.length}</span>
        </div>
      </header>

      <ul className={styles.list}>
          {assignments.map((assignment) => (
              <li key={assignment.id}>
                  <Assignment
                      assignment={assignment}
                      deleteAssignment={deleteAssignment}
                      toggleComplete={toggleComplete}
                  />
              </li>
          ))}
      </ul>
    </section>
  );
}
