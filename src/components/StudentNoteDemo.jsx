import { Component, useState } from "react";

const ananya = { id: 1, name: "Ananya", initialNote: "Arrived on time." };
const ravi = { id: 2, name: "Ravi", initialNote: "Joined late." };

class StudentNoteEditor extends Component {
  state = {
    studentId: null,
    draft: "",
    showHint: false,
  };

  static getDerivedStateFromProps(props, state) {
    if (props.student.id === state.studentId) {
      return null;
    }

    return {
      studentId: props.student.id,
      draft: props.student.initialNote,
    };
  }

  render() {
    const { student } = this.props;
    const { draft, showHint } = this.state;

    return (
      <section>
        <h2>Note for {student.name}</h2>

        <textarea
          aria-label={`Note for ${student.name}`}
          value={draft}
          onChange={(event) => this.setState({ draft: event.target.value })}
        />

        <button
          type="button"
          onClick={() =>
            this.setState((state) => ({ showHint: !state.showHint }))
          }
        >
          {showHint ? "Hide hint" : "Show hint"}
        </button>

        {showHint && <p>Write a short attendance note.</p>}
      </section>
    );
  }
}

export default function StudentNoteDemo() {
  const [student, setStudent] = useState(ananya);

  return (
    <>
      <button type="button" onClick={() => setStudent(ananya)}>
        Ananya
      </button>
      <button type="button" onClick={() => setStudent(ravi)}>
        Ravi
      </button>
      <StudentNoteEditor student={student} />
    </>
  );
}
