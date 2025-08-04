import Head from 'next/head'
import Header from '../components/Header'
import Gallery from '../components/Gallery'
import ContactForm from '../components/ContactForm'
import MapSection from '../components/MapSection'

export default function Home() {
  return (
    <div>
      <Head>
        <title>BPRv São Paulo</title>
      </Head>
      <Header />
      <main className="p-6 space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-4">Sobre o BPRv</h2>
          <p>O Batalhão de Polícia Rodoviária (BPRv) é responsável pela fiscalização, patrulhamento e segurança nas rodovias estaduais de São Paulo.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4">Bases Operacionais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white shadow-md rounded-lg p-4">Base Leste - Rodovia Ayrton Senna</div>
            <div className="bg-white shadow-md rounded-lg p-4">Base Oeste - Rodovia Raposo Tavares</div>
            <div className="bg-white shadow-md rounded-lg p-4">Base Norte - Rodovia Fernão Dias</div>
            <div className="bg-white shadow-md rounded-lg p-4">Base Sul - Rodovia Régis Bittencourt</div>
          </div>
        </section>
        <Gallery />
        <ContactForm />
        <MapSection />
      </main>
      <footer className="bg-gray-800 text-white text-center p-4 mt-12">
        &copy; 2025 BPRv São Paulo - Todos os direitos reservados.
      </footer>
    </div>
  )
}