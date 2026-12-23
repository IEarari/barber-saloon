export default function ContactRow({ label, children }) {
  return (
    <div className="border-b border-line py-4">
      <dt className="font-extrabold">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  )
}
