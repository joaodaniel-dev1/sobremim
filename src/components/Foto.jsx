import { useState } from 'react'

export default function Foto({ arquivo, alt, className = 'foto' }) {
  const [erro, setErro] = useState(false)
  if (erro)
    return (
      <div className={`${className} vazia`}>
        Adicione
        <br />
        {arquivo}
      </div>
    )
  return (
    <img className={className} src={`./fotos/${arquivo}`} alt={alt} onError={() => setErro(true)} />
  )
}
