import Layout from '../components/Layout'
import projects from '../projects-data'
import ProjectCard from '../components/ProjectCard'
import RecentCarousel from '../components/RecentCarousel'

export default function Home(){
  const featured = projects.slice(0,3)
  return (
    <Layout>
      <section className="header-hero mt-6">
        <div className="container">
          <h1 className="text-4xl font-bold">Ayanda Ntombela</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl">Business Analyst & Innovation Strategist. I blend data-led insights, product strategy, and foresight to drive impact across sustainability, fintech, and development.</p>
          <div className="mt-6">
            <a href="/cv-ayanda.pdf" className="btn" download>Download CV</a>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <h2 className="text-2xl font-semibold mb-6">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map(p => <ProjectCard key={p.slug} p={p} />)}
        </div>

        <RecentCarousel projects={projects} />
      </section>
    </Layout>
  )
}
