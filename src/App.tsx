import { Header } from "./components/Header";
import { Assignments } from "./components/Assignments";
import {useAssignmentState} from "./helpers/assignmentHelpers";

function App() {
    const {assignments, addAssignment, deleteAssignment, toggleComplete} = useAssignmentState();
  return (
    <>
      <Header
          addAssignment = {addAssignment} />
      <Assignments
        assignments={assignments}
        deleteAssignment={deleteAssignment}
        toggleComplete={toggleComplete}
      />
    </>
  );
}

export default App;
