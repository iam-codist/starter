import { useEffect, useState } from "react";
function AttendanceTimer() {
  const [seconds, setSeconds] = useState(0);
  const [runStage, setRunStage] = useState("idle"); // idle | start | stopped
  const [isRunning, setIsRunning] = useState(true);
  const isActive = runStage === "start";
  const tick = isActive && isRunning;
  let primaryLabel = "Start";
  if (isActive) {
    primaryLabel = isRunning ? "Pause" : "Resume";
  }
  function handlePrimaryClick() {
    if (isActive) {
      setIsRunning((running) => !running); // If is running is false, it will return true, and if it is true, it will return false
      return;
    }
    setSeconds(0);
    setRunStage("start");
    setIsRunning(true);
  }
  function clearTime() {
    setSeconds(0);
    setRunStage("idle");
    setIsRunning(false);
  }
  // UseEffect Hook
  useEffect(() => {
    if (!tick) return;
    console.log("Effect Setup");
    const intervalId = window.setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);
    return () => {
      window.clearInterval(intervalId);
      console.log("Effect Cleanup");
    };
  }, [tick]);
  return (
    <div className="flex flex-col gap-8 justify-center items-center">
      <h2 className="font-mono font-bold text-4xl">Attendance Timer</h2>
      <p className="font-mono font-bold text-6xl">{seconds} seconds</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          className="bg-blue-500 p-4 rounded-lg pointer-events-auto cursor-pointer text-white font-bold hover:bg-blue-700 transition-colors duration-200 ease-in-out"
          type="button"
          onClick={handlePrimaryClick}
        >
          {primaryLabel}
        </button>
        {/* Short Circuit Evaluation */}
        {isActive && (
          <button
            className="rounded-lg border border-slate-300 bg-white p-4 font-bold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors duration-200 ease-in-out"
            type="button"
            onClick={clearTime}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

export default AttendanceTimer;
