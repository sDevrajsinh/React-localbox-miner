import React, { useState, useEffect, useRef } from "react";
import StatsCard from "../components/StatsCard";
import Controls from "../components/Controls";

export default function Home() {
  const [worker, setWorker] = useState(null);
  const [hashCount, setHashCount] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState("Idle");
  const [progress, setProgress] = useState(0);

  const workerRef = useRef();

  // Function to save stats to localStorage
  const saveToLocalStorage = () => {
    const stats = { hashCount, speed, elapsed, status, progress };
    localStorage.setItem("miningStats", JSON.stringify(stats));
  };

  useEffect(() => {
    // Load saved stats from localStorage on mount
    const savedStats = localStorage.getItem("miningStats");
    if (savedStats) {
      const { hashCount, speed, elapsed, status, progress } = JSON.parse(savedStats);
      setHashCount(hashCount || 0);
      setSpeed(speed || 0);
      setElapsed(elapsed || 0);
      setStatus(status || "Idle");
      setProgress(progress || 0);
    }

    // Initialize Web Worker
    workerRef.current = new Worker(new URL("../workers/minerWorker.js", import.meta.url));
    workerRef.current.onmessage = (e) => {
      setHashCount(e.data.hashCount);
      setSpeed(e.data.speed);
      setElapsed(e.data.elapsed);
      setProgress(Math.min((e.data.hashCount / 1e6) * 100, 100));
      // Save stats to localStorage whenever worker sends data
      saveToLocalStorage();
    };
    setWorker(workerRef.current);

    return () => {
      workerRef.current.terminate();
    };
  }, []);

  const startMining = () => {
    workerRef.current.postMessage("start");
    setStatus("Mining...");
  };

  const stopMining = () => {
    workerRef.current.postMessage("stop");
    setStatus("Stopped");
    // Save stats when stopping mining
    saveToLocalStorage();
  };

  // Optional: Function to clear localStorage (can be triggered by a new button)
  const clearStorage = () => {
    localStorage.removeItem("miningStats");
    setHashCount(0);
    setSpeed(0);
    setElapsed(0);
    setStatus("Idle");
    setProgress(0);
  };

  return (
    <div className="container text-center mt-5">
      <Controls onStart={startMining} onStop={stopMining} progress={progress} />
      <StatsCard
        hashCount={hashCount}
        speed={speed}
        elapsed={elapsed}
        status={status}
      />
      {/* Optional: Button to clear localStorage */}
      <button onClick={clearStorage} className="btn btn-warning mt-3">
        Reset Stats
      </button>
    </div>
  );
}