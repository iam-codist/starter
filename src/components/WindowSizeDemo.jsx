import { useEffect, useState } from "react";

function WindowSizeTracker() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    console.log("Resize listener added");

    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("Resize listener removed");
    };
  }, []);

  return <p className="font-mono">Window width: {width} px</p>;
}

export default function WindowSizeDemo() {
  const [showTracker, setShowTracker] = useState(false);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="mb-3 text-xl font-bold">Window width tracker</h2>

      <button
        className="mb-3 rounded-lg border border-slate-300 px-4 py-2 font-medium hover:bg-slate-100"
        type="button"
        onClick={() => setShowTracker((visible) => !visible)}
      >
        {showTracker ? "Hide tracker" : "Show tracker"}
      </button>

      {showTracker && <WindowSizeTracker />}
    </section>
  );
}
