import { useEffect, useState } from "react";

export default function FunctionLifecycleDemo() {
  const [seconds, setSeconds] = useState(0);
  const [runStage, setRunStage] = useState("idle");
  const [isRunning, setIsRunning] = useState(true);

  const isActive = runStage === "start";
  const tick = isActive && isRunning;

  let primaryLabel = "Start";
  if (isActive) {
    primaryLabel = isRunning ? "Pause" : "Resume";
  }

  console.log("[timer render]", { seconds, tick });

  function handlePrimaryClick() {
    if (isActive) {
      setIsRunning((running) => !running);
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

  useEffect(() => {
    if (!tick) {
      console.log("[timer effect] tick is false");
      return;
    }

    const intervalId = window.setInterval(() => {
      console.log("[timer event] Interval fired");
      setSeconds((previous) => previous + 1);
    }, 1000);

    console.log("[timer setup] Interval started");

    return () => {
      window.clearInterval(intervalId);
      console.log("[timer cleanup] Interval cleared");
    };
  }, [tick]);

  return (
    <section className="flex items-center flex-col gap-4 text-9xl">
      <h2 className="text-blue-500">Attendance timer</h2>
      <p>{seconds} seconds</p>

      <button
        type="button"
        className="cursor-pointer p-4 rounded-xl border-2"
        onClick={handlePrimaryClick}
      >
        {primaryLabel}
      </button>

      {isActive && (
        <button
          type="button"
          className="cursor-pointer p-4 rounded-xl border-2"
          onClick={clearTime}
        >
          Reset
        </button>
      )}
    </section>
  );
}
