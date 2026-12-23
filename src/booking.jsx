import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Layout from './layout.jsx'
import { salon, days, services } from './data.js'

const pad = (number) => String(number).padStart(2, '0')
const now = new Date()
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`

const fromLink = new URLSearchParams(location.search).get('service')
const firstService = services.find((s) => s.id === fromLink) ?? services[0]

const getDay = (date) => new Date(`${date}T00:00`)

function getSlots(service, date) {
  const slots = []
  const lastStart = salon.closeHour * 60 - service.minutes
  for (let time = salon.openHour * 60; time <= lastStart; time += 30) {
    const start = getDay(date)
    start.setHours(0, time)
    if (start > new Date()) slots.push(`${pad(Math.floor(time / 60))}:${pad(time % 60)}`)
  }
  return slots
}

function Slots({ date, slots, time, onSelect }) {
  if (!date) return <p>اختر اليوم أولاً حتى تظهر الساعات.</p>
  if (getDay(date).getDay() === salon.closedDay) {
    return <p className="text-red">الصالون مغلق يوم {days[salon.closedDay]}. اختر يوماً آخر.</p>
  }
  if (slots.length === 0) {
    return <p className="text-red">لا توجد ساعات متاحة في هذا اليوم. اختر يوماً آخر.</p>
  }
  return slots.map((slot) => (
    <label
      key={slot}
      className="cursor-pointer rounded-lg border border-line bg-white px-4 py-2 has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-red"
    >
      <input
        type="radio"
        name="time"
        value={slot}
        checked={slot === time}
        onChange={() => onSelect(slot)}
        className="sr-only"
      />
      {slot}
    </label>
  ))
}

function BookingForm() {
  const [serviceId, setServiceId] = useState(firstService.id)
  const [date, setDate] = useState('')
  const [slots, setSlots] = useState([])
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState({ text: '', error: false })

  const service = services.find((s) => s.id === serviceId)

  function refreshSlots(newServiceId, newDate) {
    const newService = services.find((s) => s.id === newServiceId)
    setServiceId(newServiceId)
    setDate(newDate)
    setSlots(newDate ? getSlots(newService, newDate) : [])
    setTime('')
    setMessage({ text: '', error: false })
  }

  const showError = (text) => setMessage({ text, error: true })

  function handleSubmit(event) {
    event.preventDefault()
    const cleanName = name.trim()

    if (!date) return showError('اختر يوم الموعد.')
    if (date < today) return showError('هذا اليوم مضى. اختر يوماً آخر.')
    if (!time) return showError('اختر ساعة الموعد.')
    if (!cleanName) return showError('اكتب اسمك.')

    const text = [
      `مرحباً ${salon.name}، بدي أحجز موعد:`,
      `الاسم: ${cleanName}`,
      `الخدمة: ${service.name}`,
      `اليوم: ${days[getDay(date).getDay()]} ${date}`,
      `الساعة: ${time}`,
    ].join('\n')

    setMessage({ text: 'فتحنا لك واتساب. أرسل الرسالة، والصالون يؤكد لك الموعد.', error: false })
    window.open(`https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <form className="mt-9 max-w-2xl" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="font-extrabold">الخدمة</label>
          <select
            id="service"
            className="field"
            value={serviceId}
            onChange={(event) => refreshSlots(event.target.value, date)}
          >
            {services.map((s) => (
              <option key={s.id} value={s.id}>{`${s.name} (${s.price} شيكل)`}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="date" className="font-extrabold">اليوم</label>
          <input
            id="date"
            type="date"
            min={today}
            className="field"
            value={date}
            onChange={(event) => refreshSlots(serviceId, event.target.value)}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="font-extrabold">الساعة</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          <Slots date={date} slots={slots} time={time} onSelect={setTime} />
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="name" className="font-extrabold">الاسم</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          className="field"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <p role="status" className={`mt-5 font-medium ${message.error ? 'text-red' : ''}`}>{message.text}</p>
      <button type="submit" className="btn mt-3">أرسل الحجز على واتساب</button>
    </form>
  )
}

function Booking() {
  return (
    <Layout page="booking">
      <main className="container-page py-12">
        <h1 className="text-4xl font-extrabold">احجز موعدك</h1>
        <p className="mt-3 text-lg">الموعد يتثبت بعد ما يؤكده الصالون على واتساب.</p>
        <BookingForm />
      </main>
    </Layout>
  )
}

createRoot(document.getElementById('root')).render(<Booking />)
