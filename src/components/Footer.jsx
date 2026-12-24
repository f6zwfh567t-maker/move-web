import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react'
export default function Footer() {
  return <footer className="bg-[#0A0A0A] text-white">
    <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
      <div>
        <Link to="/" className="text-4xl font-extrabold tracking-[-2px]">MOVE<span className="text-yellow-400">.</span></Link>
        <p className="mt-4 max-w-sm text-sm leading-7 text-white/55">Bougez devient facile. Une nouvelle expérience de mobilité urbaine pensée pour Yaoundé.</p>
        <div className="mt-6 flex items-center gap-2 text-sm text-white/70"><MapPin size={16} className="text-yellow-400"/> Yaoundé, Cameroun</div>
      </div>
      <div>
        <h3 className="font-bold">Explorer</h3>
        <div className="mt-5 flex flex-col gap-3 text-sm text-white/60">
          <Link to="/services" className="hover:text-yellow-400">Nos services</Link><Link to="/fonctionnement" className="hover:text-yellow-400">Comment ça marche</Link><Link to="/conducteurs" className="hover:text-yellow-400">Devenir conducteur</Link><Link to="/a-propos" className="hover:text-yellow-400">À propos</Link><Link to="/telecharger" className="hover:text-yellow-400">Télécharger l’application</Link>
        </div>
      </div>
      <div>
        <h3 className="font-bold">Contact</h3>
        <div className="mt-5 flex flex-col gap-4 text-sm text-white/60">
          <a href="mailto:contact@move.cm" className="flex items-center gap-3 hover:text-yellow-400"><Mail size={16}/> contact@move.cm</a>
          <span className="flex items-center gap-3"><Phone size={16}/> Coordonnées à renseigner</span>
          <Link to="/contact" className="flex items-center gap-2 font-semibold text-yellow-400">Nous écrire <ArrowUpRight size={15}/></Link>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10"><div className="container-page flex flex-col justify-between gap-3 py-5 text-xs text-white/40 sm:flex-row"><span>© {new Date().getFullYear()} MOVE. By OKOO MONSTER ENTREPRISE .</span><span>Bougez devient facile ! </span></div></div>
  </footer>
}
