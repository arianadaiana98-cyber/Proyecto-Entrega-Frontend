import { useContext } from 'react'
import { useParams, useNavigate } from 'react-router'
import { ChatContext } from '../Context/ChatContext'
import ChatList from '../Components/ChatList/ChatList'
import MessageForm from '../Components/MessageForm/MessageForm'

export default function ChatScreen() {
  const { chat_id } = useParams()
  const navigate = useNavigate()
  const { getChatById } = useContext(ChatContext)

  const chat = getChatById(chat_id)

  if (chat === null) {
    return <p className="vacio">Chat no encontrado</p>
  }

  return (
    <div className="app-layout">
      <section className="panel-lista solo-pc">
        <header className="barra">
          <h1>Bahía Chat</h1>
        </header>
        <ChatList />
      </section>

      <section className="panel-chat">
        <header className="barra">
          <button
            className="boton-volver"
            onClick={() => navigate('/home')}
            aria-label="Volver a los chats"
          >
            ←
          </button>
          <div className="avatar">{chat.nombre[0]}</div>
          <div>
            <h2>{chat.nombre}</h2>
            <span>{chat.ultima_conexion}</span>
          </div>
        </header>

        <div className="mensajes">
          {chat.mensajes.map((mensaje, index) => (
            <div
              key={index}
              className={mensaje.autor === 'user' ? 'burbuja mia' : 'burbuja suya'}
            >
              <p>{mensaje.contenido}</p>
              <span>{mensaje.hora}</span>
            </div>
          ))}
        </div>

        <MessageForm chat_id={chat.id} />
      </section>
    </div>
  )
}