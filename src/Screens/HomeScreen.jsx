import ChatList from '../Components/ChatList/ChatList'

export default function HomeScreen() {
  return (
    <div className="app-layout">
      <section className="panel-lista">
        <header className="barra">
          <h1>Bahía Chat</h1>
        </header>
        <ChatList />
      </section>

      <section className="panel-chat vacio solo-pc">
        <p>Elegí un chat para ver la conversación</p>
      </section>
    </div>
  )
}