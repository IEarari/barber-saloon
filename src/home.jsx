import { createRoot } from 'react-dom/client'
import Layout from './layout.jsx'
import { salon, days, services } from './data.js'

function Hero() {
  return (
    <section className="bg-white">
      <div className="container-page flex items-center justify-between gap-8 py-14 md:py-20">
        <div>
          <h1 className="max-w-xl text-4xl leading-tight font-extrabold md:text-6xl md:leading-tight">
            قصتك جاهزة على موعدك
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            اختر الخدمة والساعة من الموقع، وأرسل الحجز على واتساب، وتعال بدون انتظار.
          </p>
          <a href="./booking.html" className="btn mt-8">احجز الآن</a>
        </div>
        <div className="flex shrink-0 flex-col items-center md:ml-16" aria-hidden="true">
          <div className="size-10 rounded-full bg-navy md:size-16"></div>
          <div className="h-4 w-16 rounded-t-lg bg-navy md:h-5 md:w-28"></div>
          <div className="pole h-56 w-12 md:h-72 md:w-20"></div>
          <div className="h-4 w-16 rounded-b-lg bg-navy md:h-5 md:w-28"></div>
        </div>
      </div>
    </section>
  )
}

function TopServices() {
  return (
    <div>
      <h2 className="text-2xl font-extrabold">أكثر الخدمات طلباً</h2>
      <ul className="mt-4">
        {services.slice(0, 3).map((service) => (
          <li key={service.id} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <span className="font-medium">{service.name}</span>
            <span className="font-extrabold">{service.price} شيكل</span>
          </li>
        ))}
      </ul>
      <a href="./services.html" className="mt-5 inline-block font-extrabold text-red underline">
        شاهد كل الخدمات والأسعار
      </a>
    </div>
  )
}

function Hours() {
  return (
    <div>
      <h2 className="text-2xl font-extrabold">أوقات الدوام</h2>
      <dl className="mt-4">
        {days.map((day, index) => {
          const closed = index === salon.closedDay
          const time = closed ? 'مغلق' : `${salon.openHour}:00 - ${salon.closeHour}:00`
          return (
            <div key={day} className={`flex justify-between border-b border-line py-3 ${closed ? 'text-red' : ''}`}>
              <dt className="font-medium">{day}</dt>
              <dd dir={closed ? undefined : 'ltr'}>{time}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}

function Home() {
  return (
    <Layout page="home">
      <main>
        <Hero />
        <section className="container-page grid gap-12 py-14 md:grid-cols-2 md:gap-16">
          <TopServices />
          <Hours />
        </section>
      </main>
    </Layout>
  )
}

createRoot(document.getElementById('root')).render(<Home />)
