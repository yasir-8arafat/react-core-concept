import { use } from "react"
import CmntCard from './cmntComponent'

export default function fetchCmnt({ cmntProp }) {
    const getCmntData = use(cmntProp)
    // console.log(getCmntData);
    return (
        <div className="cmnDesign">
            <h1>ALL User Comment Here</h1>
            <h3>
                Totla Number Of Comment : {getCmntData.length}
            </h3>
            <div className="cardContainer">
                {getCmntData.map(eachCmnt => <CmntCard key={eachCmnt.id} propOfCmnt={eachCmnt}></CmntCard>)}
            </div>
        </div>
    )
}