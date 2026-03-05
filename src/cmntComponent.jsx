export default function CommentCard({ propOfCmnt }) {
    return (
        <div className="card">
            <h4>Name</h4>
            <p>{propOfCmnt.name}</p>
            <h4>Email</h4>
            <p>{propOfCmnt.email}</p>
            <hr />
            <h4>Comment</h4>
            <p>{propOfCmnt.body}</p>
        </div>
    )
}