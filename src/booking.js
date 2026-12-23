import { salon, days } from './data.js'

const pad = (number) => String(number).padStart(2, '0')

export function getToday() {
  const now = new Date()
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export const getDayIndex = (date) => new Date(`${date}T00:00`).getDay()

export function getSlots(date, service) {
  const slots = []
  const lastStart = salon.closeHour * 60 - service.minutes
  for (let time = salon.openHour * 60; time <= lastStart; time += 30) {
    const start = new Date(`${date}T00:00`)
    start.setHours(0, time)
    if (start > new Date()) slots.push(`${pad(Math.floor(time / 60))}:${pad(time % 60)}`)
  }
  return slots
}

export function getWhatsappUrl({ name, service, date, time }) {
  const text = [
    `مرحباً ${salon.name}، بدي أحجز موعد:`,
    `الاسم: ${name}`,
    `الخدمة: ${service.name}`,
    `اليوم: ${days[getDayIndex(date)]} ${date}`,
    `الساعة: ${time}`,
  ].join('\n')
  return `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(text)}`
}
