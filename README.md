# Bahía Chat (chat para web de proyecto personal de invitaciones)

Trabajo práctico final del Curso de Programador Web Inicial - Front End Developer (UTN.BA)

Link al sitio: https://proyecto-entrega-frontend.vercel.app/

## Desafío elegido

Elegí la aplicación de mensajería similar a WhatsApp, adaptada a mi emprendimiento de invitaciones digitales, Bahía Invitaciones. Cada chat es una clienta que consulta por una invitación.

La app tiene:

- Login con validación de nombre y email.
- Lista de chats con el último mensaje y la hora.
- Pantalla de conversación, que se abre según el id del chat en la URL.
- Envío de mensajes, que se actualizan en la conversación y en la lista.
- Diseño responsive mobile first, en el celular se ve una pantalla a la vez y en la computadora la lista y el chat quedan uno al lado del otro.

## Tecnologías y librerías

- React (con Vite)
- React Router
- Context API
- CSS

## Cómo está organizado

- `Screens`: las pantallas de la app (login, inicio, chat y página no encontrada).
- `Components`: la lista de chats y el formulario de mensajes.
- `Context`: el contexto que guarda los chats y las funciones para buscar un chat y enviar mensajes.
- `data`: los chats de ejemplo.

## Dificultades

- Entender por qué hay que copiar el estado en vez de modificarlo directamente para que React actualice la pantalla al enviar un mensaje.
- Conectar el proyecto con el repositorio correcto de GitHub.
- Al publicar en Vercel, recargar una ruta como `/chat/1` daba error 404. Lo resolví con el archivo `vercel.json`.
- z desde 320px hasta pantallas grandes, sobre todo mostrar la lista y el chat juntos en la computadora sin cambiar las rutas.
- El id que llega por la URL es texto y en los datos es un número, así que hubo que convertirlo para encontrar el chat.

## Cómo correrlo

npm install
npm run dev