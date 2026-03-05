export default function userComponent({ userProp }) {
    return (
        <div className="card">
            <h4>User Name</h4>
            <p>{userProp.name}</p>
            <h4>Email</h4>
            <p>{userProp.email}</p>
            <hr />
            <h4>Address</h4>
            <p>City : {userProp.address.city}</p>
            <p>Street : {userProp.address.street} </p>
            <p>Contact :{userProp.phone} </p>
        </div>
    )
}