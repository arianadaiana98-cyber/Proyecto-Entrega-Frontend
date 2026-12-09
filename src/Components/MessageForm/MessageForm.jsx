import { useState, useContext } from 'react'
import { ChatContext } from '../../Context/ChatContext'

export default function MessageForm(props) {
  const { enviarMensaje } = useContext(ChatContext)
  const [texto, setTexto] = useState('')

  function handleChange(e) {
    setTexto(e.target.value)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (texto.trim() === '') {
      return
    }
    enviarMensaje(props.chat_id, texto)
    setTexto('')
  }

 return (
    <form className="form-mensaje" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribí un mensaje"
        aria-label="Mensaje"
        value={texto}
        onChange={handleChange}
      />
      <button className="boton" type="submit">Enviar</button>
    </form>
  )
}