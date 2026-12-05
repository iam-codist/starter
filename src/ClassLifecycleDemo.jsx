import { Component, createRef, useState } from "react";

class ClassWindowTracker extends Component {
  constructor(props) {
    super(props);
    this.state = { width: window.innerWidth };
    this.readout = createRef();
    console.log("constructor");
  }

  static getDerivedStateFromProps(props, state) {
    console.log("getDerivedStateFromProps", props.label, state.width);
    return null;
  }

  handleResize = () => {
    const width = window.innerWidth;
    console.log("setState", width);
    this.setState({ width });
  };

  shouldComponentUpdate(nextProps, nextState) {
    const shouldUpdate =
      nextProps.label !== this.props.label ||
      nextState.width !== this.state.width;

    console.log("shouldComponentUpdate", shouldUpdate);
    return shouldUpdate;
  }

  render() {
    console.log("render", this.state.width);

    return (
      <p ref={this.readout}>
        {this.props.label}: {this.state.width} px
      </p>
    );
  }

  componentDidMount() {
    window.addEventListener("resize", this.handleResize);
    console.log("componentDidMount");
  }

  getSnapshotBeforeUpdate() {
    const previousText = this.readout.current.textContent;
    console.log("getSnapshotBeforeUpdate", previousText);
    return previousText;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log("componentDidUpdate", {
      previousLabel: prevProps.label,
      previousWidth: prevState.width,
      before: snapshot,
      after: this.readout.current.textContent,
    });
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.handleResize);
    console.log("componentWillUnmount");
  }
}

export default function ClassLifecycleDemo() {
  const [showTracker, setShowTracker] = useState(true);
  const [shortLabel, setShortLabel] = useState(false);
  const label = shortLabel ? "Width" : "Window width";

  return (
    <section>
      <h2>Class lifecycle demo</h2>

      <button
        type="button"
        onClick={() => setShowTracker((visible) => !visible)}
      >
        {showTracker ? "Hide tracker" : "Show tracker"}
      </button>
      <button type="button" onClick={() => setShortLabel((short) => !short)}>
        Change label
      </button>

      {showTracker && <ClassWindowTracker label={label} />}
    </section>
  );
}
