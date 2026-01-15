export const BasicTypes = () => {
  const name: string = 'Juan'
  const age: number = 38
  const isActive: boolean = true

  const powers: string[] = ['React', 'React Native']

  return (
    <>
      <h3>Tipos Básicos</h3>
      {`${name} -  ${age} - ${isActive ? 'Activo' : 'No activo'}`}

      <ul>
        {powers.map((power, index) => (
          <li key={index}>{power}</li>
        ))}
      </ul>
    </>
  )
}
