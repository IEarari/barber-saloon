import { salon } from '../data.js'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page flex flex-wrap justify-between gap-3 py-7">
        <p>
          {salon.name}، {salon.address}
        </p>
        <p dir="ltr">{salon.phone}</p>
      </div>
    </footer>
  )
}
