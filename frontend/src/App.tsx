import "./App.css";
import { TaskList } from "./components/TaskList";

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">Task Manager</h1>
      <TaskList />
    </div>
  );
}

export default App;
