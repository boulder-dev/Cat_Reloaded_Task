// her i import delete icon from react-icons library .
import { IoClose } from "react-icons/io5";
import "../Styles/CompleteTasks.css";
function CompleteTasks({ prop1 }) {
  /*
    This function will remove the task from tasks array
    by making filtration to return all tasks have id not equal to id of this task .
  */
  function deleteTask(id) {
    prop1[1]((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }
  // her i save num of complete tasks in variable to use show it in status container .
  let countCompleteTasks = prop1[0].filter((task) => {
    return task.completed === true;
  }).length;
  return (
    <div className="complete">
      <div className="header">
        <span>Completed</span>
        <span>{countCompleteTasks}</span>
      </div>
      <ul>
        {/*
          this filteration will show tasks that has completed state true 
          if its length more than 0 else it will show another message 
        */}
        {prop1[0].filter((task) => task.completed === true).length > 0 ? (
          prop1[0]
            .filter((task) => task.completed === true)
            .map((task) => (
              <li key={task.id}>
                <div className="info">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => {
                      /*
                        on state of chekbox button changed this function 
                        will change completed state of task from true to false .
                      */
                      prop1[1]((prevTasks) =>
                        prevTasks.map((item) =>
                          /* 
                            if id of current task equal to id of any task in tasks array 
                            it will return this iten in new object with its properties 
                            and will change its cmpleted state to false 
                          */
                          item.id === task.id
                            ? { ...item, completed: false }
                            : // else it will return this item with it same completed state .
                              item,
                        ),
                      );
                    }}
                  />
                  <span>{task.text}</span>
                </div>
                <IoClose className="del" onClick={() => deleteTask(task.id)} />
              </li>
            ))
        ) : (
          <span className="not-found">No Tasks Found</span>
        )}
      </ul>
    </div>
  );
}
export default CompleteTasks;
