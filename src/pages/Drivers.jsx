import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { ArrowRight, Handshake, TrendingUp, Headset } from 'lucide-react'
const benefits = [{icon:Handshake,title:'Un réseau de partenaires',text:'Rejoignez un service conçu pour connecter conducteurs et passagers.'},{icon:TrendingUp,title:'Développez votre activité',text:'Accédez à de nouvelles opportunités de courses et développez votre clientèle.'},{icon:Headset,title:'Un accompagnement',text:'Une équipe MOVE sera disponible pour vous guider dans votre parcours partenaire.'}]
export default function Drivers() {
 return <><PageIntro eyebrow="Devenir conducteur" title="Faisons avancer la mobilité, ensemble." text="Vous êtes chauffeur ou conducteur de moto et souhaitez rejoindre MOVE ? Découvrez notre démarche partenaire."/>
 <section className="section-pad container-page"><div className="grid gap-6 md:grid-cols-3">{benefits.map(b=>{const Icon=b.icon;return <article key={b.title} className="rounded-3xl border border-gray-100 p-7"><span className="inline-flex rounded-2xl bg-yellow-100 p-3"><Icon/></span><h2 className="mt-6 text-xl font-extrabold">{b.title}</h2><p className="mt-3 text-sm leading-7 text-gray-500">{b.text}</p></article>})}</div>
 <div className="mt-12 rounded-3xl bg-[#0A0A0A] p-8 text-white md:p-12"><h2 className="text-3xl font-extrabold">Prêt à rejoindre MOVE ?</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">Présentez-nous votre profil et le type de service qui vous intéresse. Notre équipe pourra vous communiquer les prochaines étapes.</p><Link to="/contact" className="btn-primary mt-7">Contacter l’équipe MOVE <ArrowRight size={17}/></Link></div></section>
 </>
}