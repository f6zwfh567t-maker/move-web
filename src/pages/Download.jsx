import { Link } from 'react-router-dom'
import {
  Apple, Smartphone, Download, ShieldCheck, CarFront, Bike, Users,
  ArrowUpRight, CheckCircle2, MapPin, Navigation, Star, Clock3,
  ChevronRight, Sparkles, SmartphoneNfc
} from 'lucide-react'

const androidApk = import.meta.env.VITE_ANDROID_APK_URL
const androidStore = import.meta.env.VITE_ANDROID_STORE_URL
const iosStore = import.meta.env.VITE_IOS_STORE_URL
const iosIpa = import.meta.env.VITE_IOS_IPA_URL

function PlatformAction({ href, children, variant = 'primary' }) {
  const style = variant === 'primary'
    ? 'bg-[#FFD400] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
    : 'border border-black/10 bg-white text-[#0A0A0A] hover:border-black/30 hover:bg-gray-50'
  if (!href) return <span className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold ${variant === 'primary' ? 'bg-[#FFF5C2] text-[#8A7100]' : 'border border-dashed border-black/15 bg-gray-50 text-gray-400'}`}>
    {children}<span className="ml-1 rounded-full bg-white/70 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide">Bientôt</span>
  </span>
  return <a href={href} target="_blank" rel="noreferrer" className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 ${style}`}>
    {children}<ArrowUpRight size={16}/>
  </a>
}

function PhonePreview() {
  return <div className="relative mx-auto w-full max-w-[390px]">
    <div className="absolute -right-2 top-12 h-32 w-32 rounded-full bg-[#FFD400]/30 blur-3xl"/>
    <div className="absolute -bottom-4 -left-4 h-36 w-36 rounded-full bg-white/15 blur-3xl"/>
    <div className="relative mx-auto w-[248px] rounded-[38px] border-[7px] border-[#262626] bg-[#111] p-2 shadow-[0_35px_90px_rgba(0,0,0,.4)] sm:w-[270px]">
      <div className="relative min-h-[470px] overflow-hidden rounded-[29px] bg-[#FAFAF7] px-4 pb-5 pt-5">
        <div className="mx-auto mb-6 h-4 w-20 rounded-full bg-[#111]"/>
        <div className="flex items-center justify-between"><span className="text-[25px] font-black tracking-[-2px] text-[#0A0A0A]">MOVE<span className="text-[#E5B900]">.</span></span><span className="rounded-full bg-white p-2 text-[#0A0A0A] shadow-sm"><MapPin size={15}/></span></div>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[.16em] text-[#A18A24]">Bonjour, bienvenue</p>
        <h3 className="mt-1 text-[22px] font-black leading-tight text-[#0A0A0A]">Où souhaitez-vous<br/>aller ?</h3>
        <div className="mt-4 rounded-2xl border border-black/[.06] bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#FFD400]"/><span className="text-[10px] font-medium text-gray-400">Lieu de départ</span></div>
          <div className="my-3 ml-1 h-4 border-l border-dashed border-gray-300"/>
          <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#0A0A0A]"/><span className="text-[10px] font-medium text-gray-400">Destination</span></div>
        </div>
        <p className="mt-5 text-[11px] font-extrabold text-[#0A0A0A]">Choisissez votre trajet</p>
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-3 rounded-2xl border border-[#FFD400] bg-[#FFF9DF] p-3"><span className="rounded-xl bg-[#FFD400] p-2"><CarFront size={17}/></span><span className="text-[11px] font-extrabold">MOVE CAR</span><ChevronRight className="ml-auto" size={15}/></div>
          <div className="flex items-center gap-3 rounded-2xl border border-black/[.06] bg-white p-3"><span className="rounded-xl bg-gray-100 p-2"><Bike size={17}/></span><span className="text-[11px] font-extrabold">MOVE MOTO</span><ChevronRight className="ml-auto" size={15}/></div>
          <div className="flex items-center gap-3 rounded-2xl border border-black/[.06] bg-white p-3"><span className="rounded-xl bg-gray-100 p-2"><Users size={17}/></span><span className="text-[11px] font-extrabold">MOVE SHARE</span><ChevronRight className="ml-auto" size={15}/></div>
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#FFD400] py-3 text-[11px] font-black text-[#0A0A0A]"><Navigation size={13}/> Commander une course</div>
      </div>
    </div>
    <div className="absolute -left-1 top-[42%] hidden items-center gap-2 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-xl sm:flex"><span className="rounded-xl bg-[#FFF4BE] p-2"><MapPin size={17}/></span><span className="text-xs font-bold text-[#0A0A0A]">Vos trajets, simplement</span></div>
    <div className="absolute -right-1 bottom-[15%] hidden items-center gap-2 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-xl sm:flex"><span className="rounded-xl bg-[#FFF4BE] p-2"><Star size={17} fill="#FFD400" stroke="#0A0A0A"/></span><span className="text-xs font-bold text-[#0A0A0A]">Bougez en toute liberté</span></div>
  </div>
}

export default function DownloadPage() {
  return <>
    <section className="relative isolate overflow-hidden bg-[#0A0A0A] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-white/[.07]"/>
      <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-white/[.07]"/>
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.05fr_.95fr] md:items-center md:py-24">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD400]/30 bg-[#FFD400]/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FFD400]"><Sparkles size={14}/> L'application MOVE</span>
          <h1 className="mt-7 max-w-[620px] text-[42px] font-black leading-[1.08] tracking-[-1.8px] sm:text-5xl lg:text-[62px]">La ville bouge.<br/>Bougez <span className="text-[#FFD400]">avec MOVE.</span></h1>
          <p className="mt-6 max-w-[510px] text-base leading-8 text-white/65">Votre prochain déplacement commence ici. Téléchargez MOVE sur votre smartphone et retrouvez vos solutions de mobilité au même endroit.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#telechargements" className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#FFD400] px-6 py-4 text-sm font-extrabold text-[#0A0A0A] transition hover:-translate-y-1 hover:bg-white"> <Download size={18}/> Télécharger l'application <ArrowUpRight size={16}/></a>
            <Link to="/services" className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10">Découvrir MOVE</Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-white/55"><span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-[#FFD400]"/> Simple à utiliser</span><span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-[#FFD400]"/> Plusieurs options de trajet</span></div>
        </div>
        <div className="relative z-10 py-3"><PhonePreview/></div>
      </div>
    </section>

    <section id="telechargements" className="scroll-mt-24 bg-[#FAFAF8] py-20 sm:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-black uppercase tracking-[.2em] text-[#A18400]">Commencez maintenant</span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0A0A0A] sm:text-4xl">Choisissez votre plateforme</h2>
          <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">Sélectionnez votre appareil pour accéder à la version de MOVE qui vous correspond.</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 lg:grid-cols-2">
          <article id="android" className="group relative overflow-hidden rounded-[30px] border border-black/[.07] bg-white p-7 shadow-[0_16px_55px_rgba(0,0,0,.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(0,0,0,.09)] sm:p-9">
            <div className="absolute right-0 top-0 h-36 w-36 translate-x-12 -translate-y-12 rounded-full bg-[#FFD400]/15 transition group-hover:scale-125"/>
            <div className="relative">
              <div className="flex items-start justify-between"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF4BF] text-[#0A0A0A]"><Smartphone size={27}/></div><span className="rounded-full bg-[#F4F4F1] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-gray-500">Android</span></div>
              <h3 className="mt-7 text-2xl font-black text-[#0A0A0A]">Pour Android</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">Installez MOVE à partir du fichier APK ou retrouvez l'application sur Google Play lorsqu'elle sera publiée.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2"><PlatformAction href={androidApk}><Download size={17}/> Télécharger APK</PlatformAction><PlatformAction href={androidStore} variant="secondary"><ArrowUpRight size={16}/> Google Play</PlatformAction></div>
              <div className="mt-6 flex items-start gap-2 border-t border-gray-100 pt-5 text-xs leading-5 text-gray-400"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-gray-400"/> Installez uniquement un APK provenant d'une source officielle MOVE.</div>
            </div>
          </article>

          <article id="ios" className="group relative overflow-hidden rounded-[30px] border border-black/[.07] bg-white p-7 shadow-[0_16px_55px_rgba(0,0,0,.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(0,0,0,.09)] sm:p-9">
            <div className="absolute right-0 top-0 h-36 w-36 translate-x-12 -translate-y-12 rounded-full bg-gray-100 transition group-hover:scale-125"/>
            <div className="relative">
              <div className="flex items-start justify-between"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1F1EF] text-[#0A0A0A]"><Apple size={27}/></div><span className="rounded-full bg-[#F4F4F1] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-gray-500">iPhone / iOS</span></div>
              <h3 className="mt-7 text-2xl font-black text-[#0A0A0A]">Pour iPhone</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">Retrouvez MOVE sur l'App Store dès sa publication. La version de test pourra être proposée via TestFlight.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2"><PlatformAction href={iosStore}><Apple size={17}/> App Store / TestFlight</PlatformAction><PlatformAction href={iosIpa} variant="secondary"><Download size={16}/> IPA (test)</PlatformAction></div>
              <div className="mt-6 flex items-start gap-2 border-t border-gray-100 pt-5 text-xs leading-5 text-gray-400"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-gray-400"/> Un fichier IPA nécessite une méthode de distribution Apple autorisée pour être installé.</div>
            </div>
          </article>
        </div>
        <p className="mt-7 text-center text-xs text-gray-400">Les liens seront activés dès la mise à disposition officielle de l'application.</p>
      </div>
    </section>

    <section className="bg-white py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center"><span className="text-[11px] font-black uppercase tracking-[.2em] text-[#A18400]">Une application, trois solutions</span><h2 className="mt-3 text-3xl font-black tracking-tight text-[#0A0A0A] sm:text-4xl">Tous vos trajets réunis</h2><p className="mt-4 text-sm leading-7 text-gray-500">Une fois l'application installée, choisissez le service adapté à votre déplacement.</p></div>
        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {[{name:'MOVE CAR',desc:'Une voiture avec chauffeur pour vos déplacements.',Icon:CarFront,tag:'Confort'},{name:'MOVE MOTO',desc:'La moto-taxi pour vos déplacements en ville.',Icon:Bike,tag:'Rapidité'},{name:'MOVE SHARE',desc:'Partagez un trajet en voiture.',Icon:Users,tag:'Partage'}].map(({name,desc,Icon,tag})=><div key={name} className="rounded-[26px] border border-black/[.06] bg-[#FAFAF8] p-7 transition hover:border-[#FFD400] hover:bg-[#FFFDF4]"><div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD400] text-[#0A0A0A]"><Icon size={24}/></span><span className="rounded-full bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gray-400">{tag}</span></div><h3 className="mt-5 text-lg font-black text-[#0A0A0A]">{name}</h3><p className="mt-2 text-sm leading-6 text-gray-500">{desc}</p></div>)}
        </div>
      </div>
    </section>

    <section className="px-5 pb-20"><div className="mx-auto max-w-5xl overflow-hidden rounded-[30px] bg-[#0A0A0A] px-7 py-12 text-center text-white sm:px-12 sm:py-14"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD400] text-[#0A0A0A]"><SmartphoneNfc size={24}/></div><h2 className="mt-5 text-2xl font-black sm:text-3xl">Votre prochain trajet commence avec MOVE.</h2><p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/60">Une question sur l'application ou son installation ? Notre équipe est là pour vous accompagner.</p><Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-[#FFD400] px-6 py-4 text-sm font-extrabold text-[#0A0A0A] transition hover:bg-white">Contacter l'équipe MOVE <ArrowUpRight size={16}/></Link></div></section>
  </>
}
