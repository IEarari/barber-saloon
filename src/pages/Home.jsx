import { Link } from 'react-router'
import { salon, days, services } from '../data.js'
import BarberPole from '../components/BarberPole.jsx'
import ServiceRow from '../components/ServiceRow.jsx'
import HoursRow from '../components/HoursRow.jsx'

export default function Home() {
  return (
    <main>
      <title>{`${salon.name} | الرئيسية`}</title>

      <section className="bg-white">
        <div className="container-page flex items-center justify-between gap-8 py-14 md:py-20">
          <div>
            <h1 className="max-w-xl text-4xl leading-tight font-extrabold md:text-6xl md:leading-tight">
              قصتك جاهزة على موعدك
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              اختر الخدمة والساعة من الموقع، وأرسل الحجز على واتساب، وتعال بدون انتظار.
            </p>
            <Link to="/booking" className="btn mt-8">
              احجز الآن
            </Link>
          </div>
          <BarberPole />
        </div>
      </section>

      <section className="container-page grid gap-12 py-14 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-2xl font-extrabold">أكثر الخدمات طلباً</h2>
          <ul className="mt-4">
            {services.slice(0, 3).map((service) => (
              <ServiceRow key={service.id} service={service} />
            ))}
          </ul>
          <Link to="/services" className="mt-5 inline-block font-extrabold text-red underline">
            شاهد كل الخدمات والأسعار
          </Link>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold">أوقات الدوام</h2>
          <dl className="mt-4">
            {days.map((day, index) => (
              <HoursRow key={day} day={day} closed={index === salon.closedDay} />
            ))}
          </dl>
        </div>
      </section>
    </main>
  )
}
