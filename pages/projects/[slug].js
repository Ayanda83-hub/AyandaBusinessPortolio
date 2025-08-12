import { useRouter } from 'next/router'
import projects from '../../projects-data'
import Layout from '../../components/Layout'
import { useApp } from '../../lib/AppContext'
import { useEffect } from 'react'

export default function ProjectDetail(){
  const router = useRouter()
  const { slug } = router.query
  const project = projects.find(p=>p.slug===slug)
  const { likes, toggleLike, bookmarks, toggleBookmark, markViewed } = useApp()

  useEffect(()=>{
    if(project?.slug) markViewed(project.slug)
  },[project])

  if(!project) return <Layout><div className="container py-12">Loading...</div></Layout>

  return (
    <Layout>
      <section className="container py-12">
        <h1 className="text-3xl font-bold">{project.title}</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">{project.description}</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold">Overview</h3>
            <p className="mt-2">Company: {project.company}</p>
            <p>Timeframe: {project.timeframe}</p>
            <p>Objectives: {project.objectives}</p>
            <p className="mt-2">Contributions: {project.contributions}</p>
            <p className="mt-2">Outcomes: {project.outcomes}</p>
            <div className="mt-4 space-x-3">
              <a href={project.link} target="_blank" rel="noreferrer" className="btn">Visit Project</a>
              {project.extraLink && <a href={project.extraLink} target="_blank" rel="noreferrer" className="btn">View Dashboard</a>}
            </div>
          </div>
          <div className="card">
            <h3 className="font-semibold">Actions</h3>
            <div className="mt-4 space-x-3">
              <button onClick={()=>toggleLike(project.slug)} className={`px-3 py-2 rounded ${likes[project.slug] ? 'bg-teal-600 text-white' : 'bg-gray-100'}`}>
                {likes[project.slug] ? 'Liked' : 'Like'}
              </button>
              <button onClick={()=>toggleBookmark(project.slug)} className={`px-3 py-2 rounded ${bookmarks[project.slug] ? 'bg-teal-600 text-white' : 'bg-gray-100'}`}>
                {bookmarks[project.slug] ? 'Saved' : 'Save'}
              </button>
            </div>
            <div className="mt-6">
              <h4 className="font-semibold">Share</h4>
              <div className="mt-2 space-x-3">
                <a className="link" href={`https://www.linkedin.com/sharing/share-offsite/?url=${typeof window !== 'undefined' ? window.location.href : ''}`} target="_blank" rel="noreferrer">Share on LinkedIn</a>
                <a className="link" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(project.title)}&url=${typeof window !== 'undefined' ? window.location.href : ''}`} target="_blank" rel="noreferrer">Tweet</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
