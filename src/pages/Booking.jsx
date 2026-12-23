import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { salon, days, services } from '../data.js'
import { getToday, getDayIndex, getSlots, getWhatsappUrl } from '../booking.js'
import TimeSlot from '../components/TimeSlot.jsx'

export default function Booking() {
  const [params] = useSearchParams()
  const fromLink = services.find((s) => s.id === params.get('service'))

  const [serviceId, setServiceId] = useState((fromLink ?? services[0]).id)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const service = services.find((s) => s.id === serviceId)
  const closed = date !== '' && getDayIndex(date) === salon.closedDay
  const slots = date && !closed ? getSlots(date, service) : []

  function resetTime() {
    setTime('')
    setError('')
    setSent(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSent(false)
    if (!date) return setError('اختر يوم الموعد.')
    if (date < getToday()) return setError('هذا اليوم مضى. اختر يوماً آخر.')
    if (!time) return setError('اختر ساعة الموعد.')
    if (!name.trim()) return setError('اكتب اسمك.')

    setError('')
    setSent(true)
    window.open(getWhatsappUrl({ name: name.trim(), service, date, time }), '_blank')
  }

  return (
    <main className="container-page py-12">
      <title>{`${salon.name} | الحجز`}</title>
      <h1 className="text-4xl font-extrabold">احجز موعدك</h1>
      <p className="mt-3 text-lg">الموعد يتثبت بعد ما يؤكده الصالون على واتساب.</p>

      <form onSubmit={handleSubmit} className="mt-9 max-w-2xl" noValidate>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="service" className="font-extrabold">الخدمة</label>
            <select
              id="service"
              className="field"
              value={serviceId}
              onChange={(event) => {
                setServiceId(event.target.value)
                resetTime()
              }}
            >
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {`${s.name} (${s.price} شيكل)`}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="date" className="font-extrabold">اليوم</label>
            <input
              id="date"
              type="date"
              className="field"
              min={getToday()}
              value={date}
              onChange={(event) => {
                setDate(event.target.value)
                resetTime()
              }}
            />
          </div>
        </div>

        <fieldset className="mt-6">
          <legend className="font-extrabold">الساعة</legend>
          <div id="slots" className="mt-3 flex flex-wrap gap-2">
            {!date && <p>اختر اليوم أولاً حتى تظهر الساعات.</p>}
            {closed && (
              <p className="text-red">الصالون مغلق يوم {days[salon.closedDay]}. اختر يوماً آخر.</p>
            )}
            {date && !closed && slots.length === 0 && (
              <p className="text-red">لا توجد ساعات متاحة في هذا اليوم. اختر يوماً آخر.</p>
            )}
            {slots.map((slot) => (
              <TimeSlot key={slot} slot={slot} checked={slot === time} onSelect={setTime} />
            ))}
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

        <p id="message" role="status" className={`mt-5 font-medium ${error ? 'text-red' : ''}`}>
          {error || (sent && 'فتحنا لك واتساب. أرسل الرسالة، والصالون يؤكد لك الموعد.')}
        </p>
        <button type="submit" className="btn mt-3">أرسل الحجز على واتساب</button>
      </form>
    </main>
  )
}
