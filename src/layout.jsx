import './style.css'
import { salon } from './data.js'

const links = [
  { page: 'home', href: './index.html', text: 'الرئيسية' },
  { page: 'services', href: './services.html', text: 'الخدمات' },
  { page: 'booking', href: './booking.html', text: 'الحجز' },
  { page: 'contact', href: './contact.html', text: 'تواصل معنا' },
]

function Header({ page }) {
  return (
    <header>
      <div className="border-b border-line bg-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3">
          <a href="./index.html" className="text-2xl font-extrabold">{salon.name}</a>
          <nav className="flex gap-5 sm:gap-8" aria-label="التنقل الرئيسي">
            {links.map((link) => {
              const active = link.page === page
              const style = active ? 'border-red' : 'border-transparent hover:border-line'
              return (
                <a
                  key={link.page}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`border-b-3 py-2 font-medium ${style}`}
                >
                  {link.text}
                </a>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="bg-navy text-white">
        <div className="container-page flex flex-wrap justify-between gap-3 py-7">
          <p>{salon.name}، {salon.address}</p>
          <p dir="ltr">{salon.phone}</p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout({ page, children }) {
  return (
    <>
      <Header page={page} />
      {children}
      <Footer />
    </>
  )
}
