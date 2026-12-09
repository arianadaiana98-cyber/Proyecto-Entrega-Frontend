import { createContext, useState } from "react";
import { initialChatState } from '../data/chatData'

export const ChatContext = createContext()

export function ChatContextProvider(props) {
    const [chats, setChats] = useState(initialChatState)

    function getChatById(chat_id) {
        for (const chat of chats) {
            if (Number(chat.id) === Number(chat_id)) {
                return chat
            }
        }
        return null
    }

    function enviarMensaje(chat_id, mensaje) {
        const nuevoMensaje = {
            autor: 'user',
            contenido: mensaje,
            hora: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false }),
        }

        setChats(chats.map(chat =>
            Number(chat.id) === Number(chat_id)
                ? { ...chat, mensajes: [...chat.mensajes, nuevoMensaje] }
                : chat
        ))
    }

    const providerValues = {
        chats: chats,
        getChatById: getChatById,
        enviarMensaje: enviarMensaje,
    }

    return (
        <ChatContext.Provider value={providerValues}>
            {props.children}
        </ChatContext.Provider>
    )
}