import PageIntro from '../components/PageIntro'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/site'
export default function Services() {
  return <><PageIntro eyebrow="Nos services" title="La bonne solution pour chaque déplacement." text="MOVE rassemble plusieurs solutions de mobilité au même endroit. Choisissez celle qui correspond à votre trajet, à vos envies et à votre budget."/>
    <section className="section-pad container-page"><div className="grid gap-6 md:grid-cols-3">{services.map(s => <ServiceCard key={s.id} service={s}/>)}</div>
    <div className="mt-14 rounded-3xl bg-[#fff9df] p-8 md:p-12"><h2 className="text-2xl font-extrabold md:text-3xl">Vous hésitez entre les services ?</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600">MOVE CAR privilégie votre déplacement individuel, MOVE MOTO la souplesse en ville et MOVE SHARE le partage du coût d’un trajet en voiture.</p></div></section>
  </>
}