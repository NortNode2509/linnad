import './App.css'
import { Linn } from './Linn'

import pariisPic from './assets/pariis.png'
import londonPic from './assets/london.jpg'
import berliinPic from './assets/berliinPc.png'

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
  const looLinn = (linn, index) => {
    return (
      <Linn  nimi={linn.nimi} kirjeldus={linn.kirjeldus} piltUrl={linn.piltUrl} />
    )
  }

  return (
    <>
     <h1>Linnad</h1>
    {linnad.map(looLinn)}
    </>
  )
}

export default App
