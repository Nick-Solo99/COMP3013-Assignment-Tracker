import {useState} from 'react';

export type assignment = {
    id: string,
    title: string,
    completed: boolean,
}

const useAssignmentState = () => {
    const [assignments, setAssignments] = useState<assignment[]>([]);

    const addAssignment = (title: string) => {
        setAssignments(prev => prev.concat({
            id: crypto.randomUUID(),
            title: title,
            completed: false,
        }));
    }

    const deleteAssignment = (id: string) => {
        setAssignments(prev => prev.filter(a => a.id !== id));
    }

    const toggleComplete = (id: string) => {
        setAssignments(prev =>
            prev.map(a => {
                if (a.id === id) {
                    const temp = structuredClone(a);
                    temp.completed = !temp.completed;
                    return temp;
                }
                return a;
            }))
    }

    return {assignments, addAssignment, deleteAssignment, toggleComplete};
}

export { useAssignmentState };