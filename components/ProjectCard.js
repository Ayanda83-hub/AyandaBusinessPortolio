import Link from 'next/link'
export default function ProjectCard({p}){
  return (
    <div className="card">
      <h3 className="text-lg font-semibold">{p.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{p.description}</p>
      <div className="mt-4 flex justify-between items-center">
        <Link href={`/projects/${p.slug}`} className="link">Details</Link>
        <a href={p.link} target="_blank" rel="noreferrer" className="text-sm text-green-600">Visit</a>
      </div>
    </div>
  )
}
