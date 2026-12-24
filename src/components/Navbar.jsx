import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Download } from 'lucide-react'

const links = [
  ['Accueil', '/'], ['Nos services', '/services'], ['Comment ça marche', '/fonctionnement'],
  ['Conducteurs', '/conducteurs'], ['À propos', '/a-propos'], ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }) => `whitespace-nowrap text-[13px] font-semibold transition-colors hover:text-yellow-700 ${isActive ? 'text-yellow-700' : 'text-[#0A0A0A]'}`

  return <header className="sticky top-0 z-50 border-b border-black/[.06] bg-white/95 backdrop-blur-xl">
    <nav className="container-page flex h-[82px] items-center justify-between gap-6">
      <Link to="/" aria-label="MOVE - Accueil" className="shrink-0 text-[32px] font-black tracking-[-2.5px] text-[#0A0A0A]">MOVE<span className="text-[#FFD400]">.</span></Link>

      <div className="hidden items-center gap-6 xl:flex">
        {links.map(([label, path]) => <NavLink key={path} to={path} className={linkClass}>{label}</NavLink>)}
      </div>

      <div className="hidden shrink-0 items-center gap-3 lg:flex">
        <NavLink to="/telecharger" className={({ isActive }) => `inline-flex items-center gap-2 rounded-full border-2 px-5 py-3 text-[13px] font-extrabold transition-all hover:-translate-y-0.5 ${isActive ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white' : 'border-[#FFD400] bg-[#FFD400] text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'}`}>
          <Download size={16} strokeWidth={2.5}/> Télécharger l'app <ArrowUpRight size={15}/>
        </NavLink>
      </div>

      <button onClick={() => setOpen(!open)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} className="rounded-xl border border-black/10 p-2.5 text-[#0A0A0A] transition hover:bg-gray-50 lg:hidden">
        {open ? <X size={22}/> : <Menu size={22}/>}
      </button>
    </nav>

    {open && <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-xl lg:hidden">
      <div className="container-page flex flex-col gap-1">
        {links.map(([label, path]) => <NavLink onClick={() => setOpen(false)} key={path} to={path} className={({ isActive }) => `rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? 'bg-[#FFF8D6] text-yellow-800' : 'text-[#0A0A0A] hover:bg-gray-50'}`}>{label}</NavLink>)}
        <Link onClick={() => setOpen(false)} to="/telecharger" className="mt-3 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFD400] px-5 py-4 text-sm font-extrabold text-[#0A0A0A] shadow-sm transition hover:bg-[#0A0A0A] hover:text-white">
          <Download size={18}/> Télécharger l'application <ArrowUpRight size={17}/>
        </Link>
      </div>
    </div>}
  </header>
}
