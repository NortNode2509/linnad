import {useState} from 'react'
import pariisPic from './assets/pariis.png'

export function Linn({nimi, kirjeldus, piltUrl}) {

    const [kylastusi, setKylastusi] = useState(0)

    const suurenda = () => {
        console.log('Suurendan')
        setKylastusi(kylastusi + 1)
    }

    //TODO vähendamise tegevus

    return (
        <div>
            <h3>{nimi}</h3>
            <div>{kylastusi}</div>
            <button>-</button>
            <button onClick={suurenda} >+</button>
            <p>{kirjeldus}</p>
            <img src={piltUrl} />
        </div>
    )
}