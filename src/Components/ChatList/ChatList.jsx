import { useContext } from 'react'
import { Link } from 'react-router'
import { ChatContext } from '../../Context/ChatContext'

export default function ChatList() {
    const { chats } = useContext(ChatContext)
    if (chats.length === 0) {
        return <p>No hay chats todavía</p>
    }
    return (
        <div>
            {chats.map(chat => {
        const ultimo = chat.mensajes[chat.mensajes.length - 1]
        return (
          <Link key={chat.id} to={'/chat/' + chat.id}>
            <h2>{chat.nombre}</h2>
            <p>{ultimo.contenido}</p>
            <span>{ultimo.hora}</span>
          </Link>
        )
      })}
    </div>
  )
}