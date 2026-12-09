import { useContext } from 'react'
import { Link, useParams } from 'react-router'
import { ChatContext } from '../../Context/ChatContext'

export default function ChatList() {
  const { chats } = useContext(ChatContext)
  const { chat_id } = useParams()

  if (chats.length === 0) {
    return <p className="vacio">No hay chats todavía</p>
  }

  return (
    <ul className="lista-chats">
      {chats.map(chat => {
        const ultimo = chat.mensajes[chat.mensajes.length - 1]
        const estaAbierto = Number(chat_id) === chat.id

        return (
          <li key={chat.id}>
            <Link
              to={'/chat/' + chat.id}
              className={estaAbierto ? 'chat-item activo' : 'chat-item'}
            >
              <div className="avatar">{chat.nombre[0]}</div>
              <div className="chat-info">
                <h2>{chat.nombre}</h2>
                <p>{ultimo.contenido}</p>
              </div>
              <span className="chat-hora">{ultimo.hora}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}