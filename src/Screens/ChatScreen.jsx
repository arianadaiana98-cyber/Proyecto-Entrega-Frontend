import { useContext } from 'react'
import { useParams, useNavigate } from 'react-router'
import { ChatContext } from '../Context/ChatContext'
import MessageForm from '../Components/MessageForm/MessageForm'

export default function ChatScreen() {
  const { chat_id } = useParams()
  const navigate = useNavigate()
  const { getChatById } = useContext(ChatContext)

  const chat = getChatById(chat_id)

  if (chat === null) {
    return <p>Chat no encontrado</p>
  }

  return (
    <div>
      <header>
        <button onClick={() => navigate('/home')}>Volver</button>
        <h2>{chat.nombre}</h2>
        <span>{chat.ultima_conexion}</span>
      </header>

      <div>
        {chat.mensajes.map((mensaje, index) => (
          <div key={index} className={mensaje.autor === 'YO' ? 'burbuja mia' : 'burbuja suya'}>
            <p>{mensaje.contenido}</p>
            <span>{mensaje.hora}</span>
          </div>
        ))}
      </div>

      <MessageForm chat_id={chat.id} />
    </div>
  )
}