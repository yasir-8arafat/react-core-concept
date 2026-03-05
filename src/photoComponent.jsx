export default function photoComponent({ componentProp }) {
    return (
        <div className="card">
            <h4>Title</h4>
            <p>{componentProp.title}</p>
            <h4>Thumbnail</h4>
            <p>{componentProp.thumbnailUrl}</p>
        </div>
    )
}