import "../Styles/AddTools.css";
function AddTools({ prop1, prop2 }) {
  /* 
  This function use to add new task and it has some properties like :
   - if the input is empty the function will return nothing .
   - else it will add new task in tasks array and the old tasks was in tasks array by setTasks() function .
   - when it add new task it will refresh the input to empty string . 
  */
  function addTask() {
    if (prop2[0].trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: prop2[0],
      completed: false,
    };
    prop1[1]([...prop1[0], newTask]);
    prop2[1]("");
  }
  // This function will save task if user click Enter button .
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      addTask();
    }
  }
  return (
    <div className="add-container">
      <input
        type="text"
        value={prop2[0]}
        // this property help us to get any value the user will write it in this input .
        onChange={(e) => prop2[1](e.target.value)} // this function that happen onChange state of the input will save any new value in task state .
        placeholder="Add a task ..."
        onKeyDown={handleKeyDown}
        autoFocus
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}
export default AddTools;
