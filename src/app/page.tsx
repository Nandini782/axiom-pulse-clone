import TokenTabs from '@/components/organisms/TokenTabs'

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-lg mb-6">Token Discovery</h1>

      {/* Allow horizontal scroll on small screens */}
      <div className="overflow-x-auto">
        <TokenTabs />
      </div>
    </main>
  )
}
