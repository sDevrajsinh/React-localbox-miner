import React from "react";

export default function StatsCard({ hashCount, speed, elapsed, status }) {
  return (
    <div className="stats-card my-3">
      <h5>Status: {status}</h5>
      <p>Hashes: {hashCount}</p>
      <p>Speed: {speed} H/s</p>
      <p>Duration: {elapsed.toFixed(1)}s</p>
    </div>
  );
}
