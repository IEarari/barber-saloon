import { Link, NavLink } from 'react-router'
import { salon } from '../data.js'

const links = [
  { to: '/', text: 'الرئيسية' },
  { to: '/services', text: 'الخدمات' },
  { to: '/booking', text: 'الحجز' },
  { to: '/contact', text: 'تواصل معنا' },
]

export default function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3">
        <Link to="/" className="text-2xl font-extrabold">
          {salon.name}
        </Link>
        <nav className="flex gap-5 sm:gap-8" aria-label="التنقل الرئيسي">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `border-b-3 py-2 font-medium ${isActive ? 'border-red' : 'border-transparent hover:border-line'}`
              }
            >
              {link.text}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
