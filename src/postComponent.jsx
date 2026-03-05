export default function AllPost({ postProp }) {
    return (
        <div className="card">
            <h5>Post Title</h5>
            <p>{postProp.title}</p>
            <hr />
            <h5>Post Description</h5>
            <p>{postProp.body}</p>
        </div>
    )
}