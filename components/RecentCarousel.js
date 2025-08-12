import Link from 'next/link'
import { useApp } from '../lib/AppContext'
export default function RecentCarousel({projects}){
  const { recent } = useApp()
  if(!recent || recent.length===0) return null
  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-3">Recent Projects</h3>
      <div className="flex space-x-4 overflow-x-auto py-2">
        {recent.map(slug => {
          const p = projects.find(x=>x.slug===slug)
          if(!p) return null
          return (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="card min-w-[240px]">
              <h4 className="font-semibold">{p.title}</h4>
              <p className="text-sm text-gray-500 mt-1">{p.description}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
