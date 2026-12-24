export default function PageIntro({ eyebrow, title, text }) {
  return <section className="page-hero"><div className="container-page">
    <span className="eyebrow text-yellow-700"><span className="h-2 w-2 rounded-full bg-yellow-400"/>{eyebrow}</span>
    <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{title}</h1>
    <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">{text}</p>
  </div></section>
}