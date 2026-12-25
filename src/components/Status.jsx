import "../Styles/Status.css";
function Status({ all, complete, notComplete }) {
  return (
    <div className="status">
      <span>
        <div>All Tasks</div>
        <div>{all}</div>
      </span>
      <span>
        <div>Compeleted Tasks</div>
        <div>{complete}</div>
      </span>
      <span>
        <div>Not Compeleted Tasks</div>
        <div>{notComplete}</div>
      </span>
    </div>
  );
}
export default Status;
