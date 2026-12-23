export default function ServiceRow({ service }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-line py-3">
      <span className="font-medium">{service.name}</span>
      <span className="font-extrabold">{service.price} شيكل</span>
    </li>
  )
}
