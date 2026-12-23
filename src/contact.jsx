import { createRoot } from 'react-dom/client'
import Layout from './layout.jsx'
import { salon } from './data.js'

const rows = [
  { label: 'العنوان', content: salon.address },
  { label: 'التلفون', content: <a className="underline" dir="ltr" href={`tel:${salon.phone}`}>{salon.phone}</a> },
  { label: 'واتساب', content: <a className="underline" href={`https://wa.me/${salon.whatsapp}`}>راسلنا على واتساب</a> },
]

function Contact() {
  return (
    <Layout page="contact">
      <main className="container-page py-12">
        <h1 className="text-4xl font-extrabold">تواصل معنا</h1>
        <div className="mt-8 grid gap-10">
          <dl>
            {rows.map((row) => (
              <div key={row.label} className="border-b border-line py-4">
                <dt className="font-extrabold">{row.label}</dt>
                <dd className="mt-1">{row.content}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
    </Layout>
  )
}

createRoot(document.getElementById('root')).render(<Contact />)
