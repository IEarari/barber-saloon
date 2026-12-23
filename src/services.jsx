import { createRoot } from 'react-dom/client'
import Layout from './layout.jsx'
import { services } from './data.js'

function ServiceCard({ service }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-white p-6">
      <h2 className="text-xl font-extrabold">{service.name}</h2>
      <p className="mt-2 flex-1 leading-relaxed">{service.text}</p>
      <p className="mt-5 flex items-baseline justify-between">
        <span className="text-2xl font-extrabold">{service.price} شيكل</span>
        <span>{service.minutes} دقيقة</span>
      </p>
      <a
        href={`./booking.html?service=${service.id}`}
        className="mt-5 rounded-lg border-2 border-navy py-2 text-center font-extrabold transition-colors hover:bg-navy hover:text-white"
      >
        احجز {service.name}
      </a>
    </article>
  )
}

function Services() {
  return (
    <Layout page="services">
      <main className="container-page py-12">
        <h1 className="text-4xl font-extrabold">الخدمات والأسعار</h1>
        <p className="mt-3 text-lg">اختر الخدمة وننقلك مباشرة لصفحة الحجز.</p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </main>
    </Layout>
  )
}

createRoot(document.getElementById('root')).render(<Services />)
