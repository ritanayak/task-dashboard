import { Dashboard } from "./components/Dashboard/Dashboard";

function App() {
  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <h1>Task Dashboard</h1>
        <p style={styles.subtitle}>Organize, prioritize, and track your tasks efficiently</p>
      </header>
      <main style={styles.main}>
        <Dashboard />
      </main>
    </div>
  );
}

const styles = {
  appContainer: { maxWidth: 800, margin: "0 auto", padding: 20, fontFamily: "Arial, sans-serif" },
  header: { textAlign: "center" as const, marginBottom: 30, color: "#280672" },
  subtitle: { color: "#141417", fontSize: 14 },
  main: { marginTop: 20 }
};

export default App;