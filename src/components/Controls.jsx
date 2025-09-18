import React from "react";
import { Button, ProgressBar } from "react-bootstrap";

export default function Controls({ onStart, onStop, progress }) {
  return (
    <div className="my-3 text-center">
      <Button variant="success" onClick={onStart} className="me-2">
        Start Mining
      </Button>
      <Button variant="danger" onClick={onStop}>
        Stop Mining
      </Button>
      <div className="mt-3">
        <ProgressBar now={progress} label={`${progress}%`} />
      </div>
    </div>
  );
}
