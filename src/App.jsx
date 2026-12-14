import Alert from "./components/Alert"
import Button from "./components/Button"

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button text="delete" variant="primary" />
        <Button text="restore" variant="secondary" />
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert/>
      </div>
    </div>
  );
}

export default App;
