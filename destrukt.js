const minuObject = {
    asi1: 'aösldjf aölsdf aölsdj ölasjd ölasjdölasjdfklajshdflkashdfk',
    mingiNumber: 2342342,
}


console.log(minuObject.asi1)
console.log(minuObject.mingiNumber)

const {mingiNumber} = minuObject

console.log(mingiNumber)


const asjad = [
    'Nipitiri',
    (nimi) => {console.log('Tere ' + nimi)}
]

const tervitus1 = asjad[1]
tervitus1('Keegi')
asjad[1](asjad[0])

const [nimi, tervitus2] = asjad

tervitus2(nimi)