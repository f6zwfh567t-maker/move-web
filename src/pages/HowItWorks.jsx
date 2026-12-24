import PageIntro from '../components/PageIntro'
import { steps } from '../data/site'
import { Smartphone, MapPin, CreditCard, CheckCircle2 } from 'lucide-react'
const details = [<MapPin/>, <Smartphone/>, <CreditCard/>, <CheckCircle2/>]
export default function HowItWorks() {
  return <><PageIntro eyebrow="Le fonctionnement" title="De votre point de départ à votre destination." text="Nous voulons rendre la réservation d’un déplacement aussi claire que possible. Voici le parcours prévu pour utiliser MOVE."/>
    <section className="section-pad container-page"><div className="grid gap-6 md:grid-cols-2">{steps.map((s,i)=><article key={s.n} className="rounded-3xl border border-gray-100 p-8"><div className="flex items-center justify-between"><span className="text-4xl font-extrabold text-yellow-500">{s.n}</span><span className="rounded-2xl bg-yellow-100 p-3">{details[i]}</span></div><h2 className="mt-7 text-xl font-extrabold">{s.title}</h2><p className="mt-3 text-sm leading-7 text-gray-500">{s.text}</p></article>)}</div>
    <p className="mt-10 rounded-2xl bg-gray-50 p-5 text-sm leading-7 text-gray-500">Les modalités exactes de réservation, de paiement et de suivi seront précisées lors de la mise en service de l’application MOVE.</p></section>
  </>
}