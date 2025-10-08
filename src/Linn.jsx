import {useState} from 'react'
import pariisPic from './assets/pariis.png'
import Button from 'react-bootstrap/Button'
import Alert from 'react-bootstrap/Alert'

export function Linn({linn}) {

    const [kylastusi, setKylastusi] = useState(0)

    const suurenda = () => {
        console.log('Suurendan')
        setKylastusi(kylastusi + 1)
    }

    //TODO vähendamise tegevus

    return (
        <div>
            <h3>{linn.nimi}</h3>
            <Button variant='warning' >-</Button>
            <Alert variant='info'>{kylastusi}</Alert>
            <Button variant='warning' onClick={suurenda} >+</Button>
            <p>{linn.kirjeldus}</p>
            <img src={linn.piltUrl} />
        </div>
    )
}