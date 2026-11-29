// Buggy: renders the time during render, so the server and the browser
// disagree and React reports a hydration error.
export default function Page() {
  return (
    <main>
      <h1>Welcome</h1>
      <p>It is {new Date().toLocaleTimeString()}.</p>
    </main>
  );
}
