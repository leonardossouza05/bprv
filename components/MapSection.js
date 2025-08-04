export default function MapSection() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Localização</h2>
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.926879624233!2d-46.62320468502249!3d-23.57004298467586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c6f3e5e4a3%3A0x7f3e4b6f5e6e6e6e!2sAv.%20Cruzeiro%20do%20Sul%2C%20260%20-%20Canind%C3%A9%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1680000000000"
          width="100%" height="400" style={{ border: 0 }} allowFullScreen="" loading="lazy"
        ></iframe>
      </div>
    </section>
  )
}