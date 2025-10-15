import styles from "./header.module.css";
import { AiOutlinePlusCircle } from "react-icons/ai";
import { uppercase } from "../../helpers/stringHelpers";
import {useState} from "react";

type Props = {
    addAssignment: (title: string) => void;
}

export function Header({ addAssignment }: Props) {
    const [input, setInput] = useState("");
  return (
    <header className={styles.header}>
      {/* This is simply to show you how to use helper functions */}
      <h1>{uppercase("bcit")} Assignment Tracker</h1>
      <form className={styles.newAssignmentForm}>
        <input placeholder="Add a new assignment"
               type="text"
               value={input}
               onChange={(e) => setInput(e.target.value)}
        />
        <button
            disabled={input.trim().length === 0}
            onClick={() => {
                addAssignment(input)
            }}
            type="button"
        >
          Create <AiOutlinePlusCircle size={20} />
        </button>
      </form>
    </header>
  );
}
