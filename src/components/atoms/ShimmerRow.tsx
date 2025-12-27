export default function ShimmerRow() {
  return (
    <div className="grid grid-cols-6 px-4 h-12 items-center border-b border-zinc-800">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-4 w-24 rounded shimmer"
        />
      ))}
    </div>
  )
}
