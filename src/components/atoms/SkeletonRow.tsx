export default function SkeletonRow() {
  return (
    <div className="grid grid-cols-6 px-4 h-12 items-center border-b border-zinc-800 animate-pulse">
      <div className="h-4 w-24 bg-zinc-700 rounded" />
      <div className="h-4 w-16 bg-zinc-700 rounded" />
      <div className="h-4 w-20 bg-zinc-700 rounded" />
      <div className="h-4 w-14 bg-zinc-700 rounded" />
      <div className="h-4 w-24 bg-zinc-700 rounded" />
      <div className="h-4 w-28 bg-zinc-700 rounded" />
    </div>
  )
}
