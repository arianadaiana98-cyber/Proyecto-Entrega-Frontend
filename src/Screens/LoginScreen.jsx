import { useState } from 'react'
import { useNavigate } from 'react-router'

export default function LoginScreen() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    nombre: '',
    email: '',
  })
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm({
      ...form,
      [name]: value,
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (form.nombre.trim() === '' || form.email.trim() === '') {
      setError('Completá tu nombre y tu email')
      return
    }
    if (!form.email.includes('@')) {
      setError('El email no es válido')
      return
    }

    setError('')
    navigate('/home')
  }

   return (
    <div className="login">
      <div className="login-caja">
        <h1>Bahía Chat</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" value={form.nombre} onChange={handleChange} />

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />

          {error && <p className="error">{error}</p>}

          <button className="boton" type="submit">Ingresar</button>
        </form>
      </div>
    </div>
  )
}