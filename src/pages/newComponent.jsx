import {useState} from "react"
import './style.css'

function NewComponent(){
    const[favAnime, SetFavAnime] = useState("")
    const[premium, setPremium] = useState(false)
    return(
        <div className={favAnime ? "active":"adjusted"}>
        {premium && <p>my favorite anime is attack of titan</p>}
        <h1>My Name is David</h1>
        <button onClick={()=>setPremium(true)}>Show</button>
        <button onClick={()=>setPremium(false)}>Hide</button>
        <button onClick={()=>SetFavAnime('Naruto')}>Click Me</button>
        </div>
    )
}

export default NewComponent;