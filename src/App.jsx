import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

//import './App.css'
import { Linn } from './Linn'
import { LinnadeLoetelu } from './LinnadeLoetelu';
import { LisaLinn } from './LisaLinn';

import pariisPic from './assets/pariis.png'
import londonPic from './assets/london.jpg'
import berliinPic from './assets/berliinPc.png'
import { useState } from 'react';
import { Button } from 'react-bootstrap';

const pariis = {
  nimi: 'Pariis',
  kirjeldus: `Pariis, Prantsusmaa pealinn, on tuntud oma rikkaliku ajaloo, kultuuri ja ikooniliste vaatamisväärsuste, nagu Eiffeli torn ja Louvre'i muuseum, poolest.`,
  piltUrl: pariisPic
}

const london = {
  nimi: 'London',
  kirjeldus: `London, Suurbritannia pealinn, on maailmakuulus oma ajalooliste vaatamisväärsuste, nagu Tower Bridge ja Buckinghami palee, ning mitmekesise kultuuri poolest. See on ka oluline globaalne finants- ja ärikeskus.`,
  piltUrl: londonPic
}

const linnad = [
  pariis,
  london,
 {
    nimi: 'Berliin',
  kirjeldus: `Berliin on ka tore`,
  piltUrl: berliinPic
 }

]

function App() {
  const [aktiivne, setAktiivne] = useState(0)
  const [lisamineAktiivne, setLisamineAktiivne] = useState(false)

  const klikkLinnal = (uusIndeks) => {
    console.log('Klikk real ' + uusIndeks)
    setLisamineAktiivne(false)
    setAktiivne(uusIndeks)
  }

  const lisaLinn = () => {
    console.log('Lisa nupp')
    setLisamineAktiivne(true)
  }

  let paremPaan = ( <LisaLinn /> )

  if (!lisamineAktiivne) {
    paremPaan = (<Linn linn={linnad[aktiivne]} />)
  }


  return (
    <Container>

     <h1>Linnad</h1>
     <Row>
      <Col xs={10} />
      <Col>
        <Button onClick={lisaLinn} >Lisa</Button>
      </Col>
     </Row>
      <Row>
        <Col xs={0} sm={4} lg={3}>
           <LinnadeLoetelu linnad={linnad} klikkLinnal={klikkLinnal} />
           <Button 
                onClick={()=> {
                  (setAktiivne((aktiivne == 0) ? 0 : (aktiivne-1)))
                  setLisamineAktiivne(false)
                }} 
           >
              Eelmine
           </Button>
           <Button 
              onClick={()=> {
                setAktiivne((aktiivne >= linnad.length-1) ? linnad.length-1 : (aktiivne+1))
                setLisamineAktiivne(false)
              }} 
           >
              Järgmine
            </Button>
        </Col>
        <Col xs={12} sm={8} lg={9} >
            {paremPaan}
        </Col>
      </Row>
    </Container>
  )
}

export default App
