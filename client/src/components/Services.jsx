import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { services } from '../data/services'

export default function Services() {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-brand-500 text-sm font-semibold uppercase tracking-widest">Our Services</span>
          <h2 className="section-heading mt-2">Every Detail. Expertly Cared For.</h2>
          <p className="section-subheading mx-auto">From a fresh wash to carefully fitted paint protection, discover the right care for your vehicle.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map(service => (
            <article key={service.id} className="group flex flex-col overflow-hidden rounded-2xl border border-dark-600 bg-white shadow-sm transition-shadow hover:shadow-xl">
              <Link to={`/services?service=${service.id}`} className="block relative overflow-hidden aspect-[4/3] focus-visible:outline-brand-500">
                <img src={service.image} alt={service.alt} loading="lazy" width="640" height="480" style={{ objectPosition: service.position }} className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-800">{service.label}</span>
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-navy-800 font-bold text-xl">{service.name}</h3>
                <p className="mt-2 text-sm font-medium text-brand-500">{service.tagline}</p>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed flex-1">{service.description}</p>
                <ul className="my-6 space-y-2">
                  {service.highlights.map(item => <li key={item} className="flex items-start gap-2 text-xs text-gray-600"><Check size={14} className="shrink-0 text-brand-500" />{item}</li>)}
                </ul>
                <Link to={`/services?service=${service.id}`} className="inline-flex items-center justify-between border-t border-dark-600 pt-4 text-sm font-semibold text-navy-800 hover:text-brand-500">Explore {service.id === 'ppf' ? 'PPF' : service.name}<ArrowRight size={16} /></Link>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center mt-10"><Link to="/services" className="inline-flex items-center gap-2 text-brand-500 hover:text-brand-600 font-medium text-sm">Explore all services <ArrowRight size={15} /></Link></div>
      </div>
    </section>
  )
}
