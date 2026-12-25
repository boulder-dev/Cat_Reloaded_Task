import Task from "./components/Tasks";
import "./app.css";
function App() {
  return (
    <>
      <div className="container">
        <span className="head">My Tasks</span>
        <Task />
      </div>
    </>
  );
}

export default App;
