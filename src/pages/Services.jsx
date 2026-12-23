import { salon, services } from '../data.js'
import ServiceCard from '../components/ServiceCard.jsx'

export default function Services() {
  return (
    <main className="container-page py-12">
      <title>{`${salon.name} | الخدمات والأسعار`}</title>
      <h1 className="text-4xl font-extrabold">الخدمات والأسعار</h1>
      <p className="mt-3 text-lg">اختر الخدمة وننقلك مباشرة لصفحة الحجز.</p>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </main>
  )
}
