// Fixed: the clock renders the same on the server and the browser, then
// fills in after mount.
"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);

  return (
    <main>
      <h1>Welcome</h1>
      <p>It is {time}.</p>
    </main>
  );
}
