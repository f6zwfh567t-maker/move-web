import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function ServiceCard({ service, compact = false }) {
  const Icon = service.icon
  return <article className="group rounded-[28px] border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 transition group-hover:bg-[#FFD400]"><Icon size={28}/></div>
    <p className="mt-7 text-xs font-bold uppercase tracking-[.13em] text-yellow-700">{service.subtitle}</p>
    <h3 className="mt-2 text-2xl font-extrabold">{service.name}</h3>
    <p className="mt-3 text-sm leading-7 text-gray-500">{service.description}</p>
    {!compact && <ul className="mt-5 space-y-2">{service.points.map(p => <li key={p} className="flex gap-2 text-sm text-gray-600"><span className="text-yellow-600">✓</span>{p}</li>)}</ul>}
    <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold">En savoir plus <ArrowUpRight size={17}/></Link>
  </article>
}