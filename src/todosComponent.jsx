export default function todoComponent({ todoProp }) {
    return (
        <div className="card">
            <h4>ToDo Title</h4>
            <p>{todoProp.title}</p>
            <hr />
            <h4>Completation status</h4>
            {/* <p>{todoProp.completed}</p> */}
            {
                todoProp.completed ? <p>Work Completed</p> : <p>Work Not Completed</p>
            }
        </div>
    )
}