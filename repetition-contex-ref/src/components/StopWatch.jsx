import { useState, useRef } from "react";

export const StopWatch = () => {
  const [time, setTime] = useState(0);
  const itervalRef = useRef(null);

  const start = () => {
    itervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(itervalRef.current);
  };
  return (
    <div>
      <h2>Stop Watch</h2>
      <h3>Time: {time}</h3>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
};
