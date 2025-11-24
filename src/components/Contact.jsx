import { useForm } from 'react-hook-form'
import { useState } from 'react'

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const onSubmit = async (data) => {
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })

      if (response.ok) {
        setMessage('¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.')
        reset()
      } else {
        setMessage('Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.')
      }
    } catch (error) {
      setMessage('Error de conexión. Por favor, intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-primary mb-4">Contáctanos</h2>
        <p className="text-center text-gray-400 mb-12">¿Quieres trabajar con nosotros? Envíanos tu información</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Nombre</label>
              <input
                type="text"
                {...register('nombre', { required: 'El nombre es requerido' })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary transition"
                placeholder="Tu nombre"
              />
              {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                {...register('email', { 
                  required: 'El email es requerido',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Email inválido'
                  }
                })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary transition"
                placeholder="tu@email.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
          </div>

          {/* Empresa */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Empresa</label>
            <input
              type="text"
              {...register('empresa')}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary transition"
              placeholder="Nombre de tu empresa"
            />
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Teléfono</label>
            <input
              type="tel"
              {...register('telefono')}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary transition"
              placeholder="Tu teléfono"
            />
          </div>

          {/* Mensaje */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Mensaje</label>
            <textarea
              {...register('mensaje', { required: 'El mensaje es requerido' })}
              rows="5"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary transition"
              placeholder="Cuéntanos qué necesitas..."
            ></textarea>
            {errors.mensaje && <p className="text-red-500 text-sm mt-1">{errors.mensaje.message}</p>}
          </div>

          {/* Mensaje de estado */}
          {message && (
            <div className={`p-4 rounded-lg ${message.includes('correctamente') ? 'bg-green-900/30 border border-green-700 text-green-400' : 'bg-red-900/30 border border-red-700 text-red-400'}`}>
              {message}
            </div>
          )}

          {/* Botón */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-3 bg-primary hover:bg-primaryLight text-white font-semibold rounded-lg transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Enviando...' : 'Enviar Mensaje'}
          </button>
        </form>

        {/* Información de contacto adicional */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <h4 className="text-primary font-semibold mb-2">Ubicación</h4>
            <p className="text-gray-400">Becerril de Campos<br />Palencia, España</p>
          </div>
          <div className="text-center">
            <h4 className="text-primary font-semibold mb-2">Empresa</h4>
            <p className="text-gray-400">Mesta Green Leafs Spain S.L.</p>
          </div>
          <div className="text-center">
            <h4 className="text-primary font-semibold mb-2">Desde</h4>
            <p className="text-gray-400">2018</p>
          </div>
        </div>
      </div>
    </section>
  )
}
