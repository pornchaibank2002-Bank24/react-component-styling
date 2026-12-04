import Alert from "./components/Alert";

function App() {
  return (
    <div
      style={{
        width: "calc(100% - 48px)",
        maxWidth: "1200px",
        margin: "40px auto",
      }}
    >
      <Alert type="error" />
      <Alert type="warning" />
      <Alert type="info" />
      <Alert type="success" />
    </div>
  );
}

export default App;