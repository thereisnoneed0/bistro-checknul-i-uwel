import React, { useEffect, useRef, useState } from "react";
import type { Toast } from "../types/types";

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

export const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {
  console.log(toast.duration);
  const DURATION = toast.duration ?? 3000;
  const startTimerRef = useRef<null | ReturnType<typeof setTimeout>>(null);
  const startDateTimer = useRef();
  const remainingTimer = useRef(DURATION);

  const [isExiting, setIsExiting] = useState(false);

  const handleRemove = () => {
    console.log("handle");
    setIsExiting(true);
    setTimeout(() => onRemove(toast.id), 1000);
  };

  const clearTimer = () => {
    if (startTimerRef.current) {
      clearTimeout(startTimerRef.current);
    }
  };
  const startTimer = () => {
    clearTimer();
    startDateTimer.current = Date.now();
    startTimerRef.current = setTimeout(
      handleRemove,
      remainingTimer.current,
      toast.id,
    );
    // startTimerRef.current = setTimeout(onRemove, DURATION, toast.id);
  };
  const pauseTimer = () => {
    const now = Date.now();

    clearTimer();
    remainingTimer.current = DURATION - (now - startDateTimer.current);

    console.log({
      remainig: remainingTimer.current,
      DURATION,
      tartDateTime: startDateTimer.current,
      betweenDates: now - startDateTimer.current,
    });
  };
  const resumeTimer = () => {
    startTimer();
  };

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, []);

  useEffect(() => {
    console.log(toast.resetKey, "resetKey", DURATION);

    remainingTimer.current = DURATION;
    startTimer();
    return clearTimer;
  }, [toast.resetKey]);

  return (
    <div
      className={`toast toast-${toast.type} ${isExiting ? "toast-leave" : "toast-enter"}`}
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
    >
      <span>{toast.message}</span>
      <button onClick={handleRemove}>x</button>
      {/* <button onClick={() => onRemove(toast.id)}>x</button> */}
    </div>
  );
};
