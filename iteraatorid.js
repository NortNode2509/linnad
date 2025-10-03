console.log('Iteraatorid')

const nimed = [
    'Kati',
    'Mati',
    'Mõmmibeebi',
    'Mõmmi'
]

const tervita = (nimi) => {
    console.log('Tere ' + nimi)
}

nimed.forEach(tervita)

const htmlTervitused = nimed.map((nimi, i) => `<h2>${i}. Tere ${nimi}</h2>`)

console.log(htmlTervitused)