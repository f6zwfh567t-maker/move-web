import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck, Clock, Smartphone, CarFront, Bike, Users } from 'lucide-react'
import { services, steps } from '../data/site'
import ServiceCard from '../components/ServiceCard'

export default function Home() {
  return <>
    <section className="overflow-hidden bg-[#fff9df]">
      <div className="container-page grid min-h-[650px] items-center gap-12 py-16 md:grid-cols-2 md:py-20">
        <div className="relative z-10">
          <span className="eyebrow text-yellow-800"><span className="h-2 w-2 rounded-full bg-yellow-500"/> La mobilité urbaine, autrement</span>
          <h1 className="mt-6 max-w-[650px] text-5xl font-extrabold leading-[1.12] tracking-[-2px] md:text-[68px]">Bougez devient <span className="text-[#D5A900]">facile.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-gray-600">Vos déplacements à Yaoundé méritent une expérience plus simple. Choisissez votre moyen de transport et avancez à votre rythme avec MOVE.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link to="/services" className="btn-primary">Découvrir nos services <ArrowRight size={18}/></Link><Link to="/fonctionnement" className="inline-flex items-center rounded-full border border-black/15 px-6 py-3.5 text-sm font-bold hover:bg-white">Comment ça marche ?</Link></div>
          <div className="mt-10 flex items-center gap-2 text-sm font-medium text-gray-500"><MapPin size={17} className="text-yellow-700"/> Pensé pour Yaoundé, Cameroun</div>
        </div>
        <div className="relative mx-auto flex min-h-[420px] w-full max-w-[520px] items-center justify-center">
          <div className="absolute h-[330px] w-[330px] rounded-full bg-[#FFD400] md:h-[420px] md:w-[420px]"/>
          <div className="relative w-[88%] rotate-[-3deg] rounded-[32px] bg-[#0A0A0A] p-6 text-white shadow-2xl md:p-9">
            <div className="flex items-center justify-between"><span className="text-2xl font-extrabold">MOVE.</span><span className="rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-extrabold tracking-widest text-black">YOUR CITY. YOUR MOVE.</span></div>
            <div className="my-8 rounded-[24px] bg-yellow-400 p-6 text-black md:p-8"><div className="flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-widest">Votre ville</p><h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Votre mobilité.</h2></div><CarFront size={76} strokeWidth={1.4}/></div><div className="mt-8 flex gap-2"><span className="rounded-full bg-black px-3 py-2 text-xs font-bold text-white">CAR</span><span className="rounded-full bg-black px-3 py-2 text-xs font-bold text-white">MOTO</span><span className="rounded-full bg-black px-3 py-2 text-xs font-bold text-white">SHARE</span></div></div>
            <div className="flex items-center justify-between text-xs text-white/60"><span>BOUGEZ DEVIENT FACILE</span><ArrowUpRight className="text-yellow-400"/></div>
          </div>
          <div className="absolute -bottom-1 left-0 rounded-2xl bg-white p-4 shadow-xl"><div className="flex items-center gap-3"><span className="rounded-xl bg-yellow-100 p-3"><ShieldCheck className="text-yellow-700"/></span><div><p className="text-sm font-bold">Une mobilité pensée pour vous</p><p className="text-xs text-gray-500">Simple. Pratique. Accessible.</p></div></div></div>
        </div>
      </div>
    </section>
    <section className="section-pad container-page">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><span className="eyebrow text-yellow-700">Nos solutions</span><h2 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight md:text-5xl">Un trajet pour chaque besoin.</h2></div><Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold">Tous nos services <ArrowUpRight size={17}/></Link></div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">{services.map(s => <ServiceCard key={s.id} service={s} compact/>)}</div>
    </section>
    <section className="bg-[#0A0A0A] py-20 text-white"><div className="container-page">
      <div className="max-w-2xl"><span className="eyebrow text-yellow-400">Comment ça marche</span><h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">Votre course, en toute simplicité.</h2><p className="mt-5 leading-7 text-white/55">Une expérience pensée pour vous accompagner de la demande jusqu’à votre destination.</p></div>
      <div className="mt-12 grid gap-8 md:grid-cols-4">{steps.map(s => <div key={s.n} className="border-t border-white/15 pt-5"><span className="text-3xl font-extrabold text-yellow-400">{s.n}</span><h3 className="mt-5 font-bold">{s.title}</h3><p className="mt-3 text-sm leading-7 text-white/55">{s.text}</p></div>)}</div>
      <Link to="/fonctionnement" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-yellow-400">Découvrir les étapes <ArrowRight size={17}/></Link>
    </div></section>
    <section className="section-pad container-page"><div className="grid items-center gap-10 rounded-[32px] bg-yellow-400 p-8 md:grid-cols-[1.5fr_1fr] md:p-14"><div><span className="eyebrow text-black/60">Rejoignez le mouvement</span><h2 className="mt-4 max-w-xl text-3xl font-extrabold tracking-tight md:text-5xl">Vous êtes conducteur ? Avançons ensemble.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-black/70">Rejoignez le réseau de partenaires MOVE et contribuez à une nouvelle expérience de mobilité urbaine.</p></div><div className="md:text-right"><Link to="/conducteurs" className="btn-dark">Devenir partenaire <ArrowUpRight size={17}/></Link></div></div></section>
  </>
}