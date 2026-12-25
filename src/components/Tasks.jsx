import { useState } from "react";
import "../Styles/Tasks.css";
import Status from "./Status";
import AddTools from "./AddTools";
import CompleteTasks from "./CompleteTasks";
import NotCompleteTasks from "./NotCompleteTasks";
function Task() {
  // Her i use useState() to react can refresh date if it change when happening re-render .
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Her i do filteration to return num of Complete Tasks .
  let countCompleteTasks = tasks.filter((task) => {
    return task.completed === true;
  }).length;

  // Her i do filteration to return num of Not Completed Tasks .
  let countNotCompleteTasks = tasks.filter((task) => {
    return task.completed === false;
  }).length;

  return (
    <div className="small-container">
      {/* In this component i'am sending three props to Status Component to use this data there */}
      <Status
        all={tasks.length}
        complete={countCompleteTasks}
        notComplete={countNotCompleteTasks}
      />

      <AddTools prop1={[tasks, setTasks]} prop2={[task, setTask]} />
      <div className="tasks-container">
        <NotCompleteTasks prop1={[tasks, setTasks]} />
        <CompleteTasks prop1={[tasks, setTasks]} />
      </div>
    </div>
  );
}
export default Task;
