
import { use } from "react"
import PhotoComponent from "./photoComponent"
export default function FetchPhoto({ photFetchProp }) {
    // console.log(photFetchProp)
    const getUserPhoto = use(photFetchProp)
    // console.log(getUserPhoto)
    return (
        <div className="cmnDesign">
            <h1>All User Albums is Here</h1>
            <h3>Total number Of User Albums : {getUserPhoto.length}</h3>
            <div className="cardContainer">
                {getUserPhoto.map(eachPhotoObj => <PhotoComponent key={eachPhotoObj.id} componentProp={eachPhotoObj}></PhotoComponent>)}
            </div>
        </div>
    )
}