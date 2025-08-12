import Layout from '../components/Layout'
import projects from '../projects-data'
import ProjectCard from '../components/ProjectCard'

export default function Projects(){
  return (
    <Layout>
      <section className="container py-12">
        <h1 className="text-3xl font-bold mb-6">Projects</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </section>
    </Layout>
  )
}
