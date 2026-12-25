import { invoke, isTauri } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [platform, setPlatform] = useState("");
  const [taps, setTaps] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isTauri()) {
      setPlatform("browser preview, without Rust");
      return;
    }
    invoke<string>("platform")
      .then((name) => setPlatform(`Rust on ${name}`))
      .catch((reason) => setError(String(reason)));
  }, []);

  async function handleTap() {
    if (!isTauri()) {
      setTaps((count) => count + 1);
      return;
    }
    try {
      setTaps(await invoke<number>("tap"));
    } catch (reason) {
      setError(String(reason));
    }
  }

  return (
    <main>
      <h1>It works!</h1>
      <p>{platform}</p>
      <button type="button" onClick={handleTap}>
        Tapped {taps} times
      </button>
      {error && <p role="alert">{error}</p>}
    </main>
  );
}

export default App;
