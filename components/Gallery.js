export default function Gallery() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Galeria Institucional</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src="/images/imagem1.jpg" alt="Patrulhamento" className="rounded shadow" />
        <img src="/images/imagem2.jpg" alt="Fiscalização" className="rounded shadow" />
        <img src="/images/imagem3.jpg" alt="Campanha Educativa" className="rounded shadow" />
      </div>
    </section>
  )
}