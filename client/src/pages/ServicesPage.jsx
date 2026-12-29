import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Droplets, Sparkles, Shield, Layers } from 'lucide-react'
import { services } from '../data/services'

const icons = { bath: Droplets, detailing: Sparkles, ceramic: Shield, ppf: Layers }

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const service = services.find(item => item.id === searchParams.get('service')) || services[1]

  return (
    <div className="pt-24 pb-24 bg-dark-800 min-h-screen">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest">The art of car care</p>
        <h1 className="section-heading mt-3">Made for your vehicle.</h1>
        <p className="section-subheading">Explore the craft behind every wash, every finish and every layer of protection.</p>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Service categories" className="flex flex-wrap gap-3 mb-8">
          {services.map(item => {
            const Icon = icons[item.id]
            const active = item.id === service.id
            return <button key={item.id} type="button" aria-pressed={active} onClick={() => setSearchParams({ service: item.id }, { preventScrollReset: true })} className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-brand-500 ${active ? 'bg-navy-800 border-navy-800 text-white' : 'bg-white border-dark-500 text-navy-800 hover:border-brand-500'}`}><Icon size={16} />{item.name}</button>
          })}
        </nav>
        <section key={service.id} aria-label={service.name}>
          <div className="grid lg:grid-cols-2 overflow-hidden rounded-3xl bg-navy-900 text-white">
            <div className="relative min-h-[320px] lg:min-h-[540px]">
              <img src={service.image} alt={service.alt} width="900" height="1100" style={{ objectPosition: service.position }} className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute bottom-5 left-5 rounded-full bg-navy-900/80 px-4 py-2 text-xs font-medium">Inside the WOW workshop</span>
            </div>
            <div className="p-7 sm:p-12 flex flex-col justify-center">
              <p className="text-sm uppercase tracking-widest text-brand-300 font-semibold">{service.label}</p>
              <h2 className="text-3xl sm:text-4xl font-bold mt-4">{service.name}</h2>
              <p className="mt-4 text-xl text-white/90">{service.tagline}</p>
              <p className="mt-5 text-white/70 leading-relaxed">{service.description}</p>
              <ul className="mt-6 space-y-3">{service.highlights.map(item => <li key={item} className="flex items-center gap-3 text-sm"><Check size={17} className="text-brand-300 shrink-0" />{item}</li>)}</ul>
              <p className="mt-7 border-t border-white/15 pt-5 text-sm text-white/70"><span className="font-semibold text-white">Ideal for: </span>{service.bestFor}</p>
              <Link to="/booking" className="btn-primary mt-7 self-start">Book a consultation <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="mt-14 mb-7"><p className="text-brand-500 text-xs uppercase tracking-widest font-semibold">Find your treatment</p><h3 className="text-2xl sm:text-3xl text-navy-800 font-bold mt-2">Care with a clear purpose.</h3></div>
          <div className={`grid gap-5 ${service.packages.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {service.packages.map((item, index) => <article key={item.name} className="rounded-2xl border border-dark-600 p-6 sm:p-8 bg-white">
              <span className="text-sm font-semibold text-brand-500">0{index + 1}</span>
              <h4 className="text-xl text-navy-800 font-bold mt-3">{item.name}</h4>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">{item.description}</p>
              <ul className="mt-5 space-y-2">{item.features.map(feature => <li key={feature} className="flex items-start gap-2 text-sm text-gray-600"><Check size={15} className="mt-0.5 text-brand-500 shrink-0" />{feature}</li>)}</ul>
            </article>)}
          </div>
          {service.note && <p className="mt-5 text-sm leading-relaxed text-gray-600">{service.note}</p>}
          <div className="mt-14 rounded-2xl border border-dark-600 p-7 sm:p-9 bg-white">
            <h3 className="text-2xl font-bold text-navy-800">What goes into the finish</h3>
            <ol className="mt-7 grid md:grid-cols-3 gap-7">{service.process.map((step, index) => <li key={step} className="flex items-start gap-4"><span className="grid place-items-center rounded-full bg-brand-50 text-brand-500 text-sm font-bold h-9 w-9 shrink-0">{index + 1}</span><p className="text-sm text-gray-600 leading-relaxed pt-1">{step}</p></li>)}</ol>
          </div>
        </section>
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl bg-brand-50 p-7 sm:p-9">
          <div><h2 className="text-2xl font-bold text-navy-800">Not sure where to start?</h2><p className="text-gray-600 mt-2 max-w-2xl">Tell us about your vehicle and how you use it. We’ll help you choose the right treatment.</p></div>
          <Link to="/contact" className="btn-primary shrink-0 self-start sm:self-auto">Talk to our team <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  )
}
