import { useEffect, useState } from "react";

function NetworkTracker() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const handleOnline = () => setIsOnline(true);
  const handleOffline = () => setIsOnline(false);

  useEffect(() => {
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div
      style={{
        border: "2px solid black",
        padding: "10px",
        width: "300px",
        textAlign: "center",
        borderRadius: "8px",
        margin: "auto",
      }}
    >
      <h2>
        Status: {isOnline ? "🟢 Online" : "🔴 Offline"}
      </h2>
    </div>
  );
}
export default NetworkTracker;
