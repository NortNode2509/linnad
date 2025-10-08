import { Button } from "react-bootstrap"

export function LinnadeLoetelu({linnad, klikkLinnal}) {
    return (
        linnad.map((linn, indeks) => {
            return (
                <div>
                    <Button 
                        variant='link'
                        onClick={() => klikkLinnal(indeks)}
                    >
                        {linn.nimi}
                    </Button>
                </div>
            )
        })
    )
}