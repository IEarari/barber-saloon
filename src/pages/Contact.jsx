import { salon } from '../data.js'
import ContactRow from '../components/ContactRow.jsx'

export default function Contact() {
  return (
    <main className="container-page py-12">
      <title>{`${salon.name} | تواصل معنا`}</title>
      <h1 className="text-4xl font-extrabold">تواصل معنا</h1>
      <div className="mt-8 grid gap-10">
        <dl>
          <ContactRow label="العنوان">{salon.address}</ContactRow>
          <ContactRow label="التلفون">
            <a className="underline" dir="ltr" href={`tel:${salon.phone}`}>
              {salon.phone}
            </a>
          </ContactRow>
          <ContactRow label="واتساب">
            <a className="underline" href={`https://wa.me/${salon.whatsapp}`}>
              راسلنا على واتساب
            </a>
          </ContactRow>
        </dl>
      </div>
    </main>
  )
}
