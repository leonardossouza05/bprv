export default function ContactForm() {
  return (
    <section id="contato">
      <h2 className="text-2xl font-bold mb-4">Contato</h2>
      <form action="/api/contact" method="POST" className="space-y-4">
        <input type="text" name="nome" placeholder="Seu nome" className="w-full p-2 border rounded" required />
        <input type="email" name="email" placeholder="Seu email" className="w-full p-2 border rounded" required />
        <textarea name="mensagem" placeholder="Sua mensagem" className="w-full p-2 border rounded" required></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Enviar</button>
      </form>
    </section>
  )
}