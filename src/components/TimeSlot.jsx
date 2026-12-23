export default function TimeSlot({ slot, checked, onSelect }) {
  return (
    <label className="cursor-pointer rounded-lg border border-line bg-white px-4 py-2 has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-red">
      <input
        type="radio"
        name="time"
        value={slot}
        checked={checked}
        onChange={() => onSelect(slot)}
        className="sr-only"
      />
      {slot}
    </label>
  )
}
