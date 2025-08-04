export default function Header() {
  return (
    <header className="bg-blue-900 text-white p-6">
      <h1 className="text-3xl font-bold">Batalhão de Polícia Rodoviária - São Paulo</h1>
      <nav className="mt-4">
        <ul className="flex space-x-4">
          <li><a href="#sobre" className="hover:underline">Sobre</a></li>
          <li><a href="#bases" className="hover:underline">Bases</a></li>
          <li><a href="#contato" className="hover:underline">Contato</a></li>
        </ul>
      </nav>
    </header>
  )
}