interface Person {
  age: number
  firstName: string
  lastName: string
  address: Addres
}

interface Addres {
  country: string
  houseNo?: string
}

export const ObjectLiterals = () => {
  const persona: Person = {
    age: 24,
    firstName: 'Juan',
    lastName: 'Gonon',
    address: {
      country: 'Canada',
      houseNo: '615',
    },
  }
  return (
    <>
      <h3>Objeto Literal</h3>

      <pre>{JSON.stringify(persona, null, 2)}</pre>
    </>
  )
}
