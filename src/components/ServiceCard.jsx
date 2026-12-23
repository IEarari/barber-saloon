import { Link } from 'react-router'

export default function ServiceCard({ service }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-white p-6">
      <h2 className="text-xl font-extrabold">{service.name}</h2>
      <p className="mt-2 flex-1 leading-relaxed">{service.text}</p>
      <p className="mt-5 flex items-baseline justify-between">
        <span className="text-2xl font-extrabold">{service.price} شيكل</span>
        <span>{service.minutes} دقيقة</span>
      </p>
      <Link
        to={`/booking?service=${service.id}`}
        className="mt-5 rounded-lg border-2 border-navy py-2 text-center font-extrabold transition-colors hover:bg-navy hover:text-white"
      >
        احجز {service.name}
      </Link>
    </article>
  )
}
