import { salon } from '../data.js'

export default function HoursRow({ day, closed }) {
  return (
    <div className={`flex justify-between border-b border-line py-3 ${closed ? 'text-red' : ''}`}>
      <dt className="font-medium">{day}</dt>
      {closed ? (
        <dd>مغلق</dd>
      ) : (
        <dd dir="ltr">
          {salon.openHour}:00 - {salon.closeHour}:00
        </dd>
      )}
    </div>
  )
}
