import { useState } from "react";
import "./Tasks.css";
import { IoClose } from "react-icons/io5";
function Task() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  function addTask() {
    if (task.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTask("");
  }
  let countCompleteTasks = tasks.filter((task) => {
    return task.completed === true;
  }).length;
  let countNotCompleteTasks = tasks.filter((task) => {
    return task.completed === false;
  }).length;

  function deleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }
  return (
    <>
      <div className="small-container">
        <div className="status">
          <span>
            <div>All Tasks</div>
            <div>{tasks.length}</div>
          </span>
          <span>
            <div>Compelete Tasks</div>
            <div>{countCompleteTasks}</div>
          </span>
          <span>
            <div>Not Compelete Tasks</div>
            <div>{countNotCompleteTasks}</div>
          </span>
        </div>
        <div className="add-container">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add a task ..."
          />
          <button onClick={addTask}>Add</button>
        </div>
        <div className="tasks-container">
          <div className="not-complete">
            <div className="header">
              <span>Not Complete</span>
              <span>{countNotCompleteTasks}</span>
            </div>
            <ul>
              {tasks.filter((task) => task.completed === false).length > 0 ? (
                tasks
                  .filter((task) => task.completed === false)
                  .map((task) => (
                    <li key={task.id} id={task.id}>
                      <div className="info">
                        <input
                          type="radio"
                          checked={task.completed}
                          onChange={() => {
                            setTasks((prevTasks) =>
                              prevTasks.map((item) =>
                                item.id === task.id
                                  ? { ...item, completed: true }
                                  : item,
                              ),
                            );
                          }}
                        />
                        <span>{task.text}</span>
                      </div>
                      <IoClose
                        className="del"
                        onClick={() => deleteTask(task.id)}
                      />
                    </li>
                  ))
              ) : (
                <span className="not-found">No Tasks Found</span>
              )}
            </ul>
          </div>

          <div className="complete">
            <div className="header">
              <span>Complete</span>
              <span>{countCompleteTasks}</span>
            </div>
            <ul>
              {tasks.filter((task) => task.completed === true).length > 0 ? (
                tasks
                  .filter((task) => task.completed === true)
                  .map((task) => (
                    <li key={task.id}>
                      <div className="info">
                        <input
                          type="radio"
                          checked={task.completed}
                          onChange={() => {
                            setTasks((prevTasks) =>
                              prevTasks.map((item) =>
                                item.id === task.id
                                  ? { ...item, completed: false }
                                  : item,
                              ),
                            );
                          }}
                        />
                        <span>{task.text}</span>
                      </div>
                      <IoClose
                        className="del"
                        onClick={() => deleteTask(task.id)}
                      />
                    </li>
                  ))
              ) : (
                <span className="not-found">No Tasks Found</span>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
export default Task;
