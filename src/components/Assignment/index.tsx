import styles from "./assignment.module.css";
import { TbTrash } from "react-icons/tb";
import { BsCheckCircleFill } from "react-icons/bs";
import {assignment} from "../../helpers/assignmentHelpers";

type Props = {
    assignment: assignment;
    deleteAssignment: (id: string) => void;
    toggleComplete: (id: string) => void;
}

export function Assignment({ assignment, deleteAssignment, toggleComplete }: Props) {
  return (
    <div className={styles.assignment}>
      <button className={styles.checkContainer}
      onClick={() => {
          toggleComplete(assignment.id);
      }}>
          {assignment.completed ? <BsCheckCircleFill /> : <div />}
      </button>

      <p
      className={assignment.completed ? styles.textCompleted : ""}>{assignment.title}</p>

      <button className={styles.deleteButton}
      onClick={() => {
          deleteAssignment(assignment.id);
      }}>
        <TbTrash size={20} />
      </button>
    </div>
  );
}
