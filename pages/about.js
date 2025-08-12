import Layout from '../components/Layout'
export default function About(){
  return (
    <Layout>
      <section className="container py-12">
        <h1 className="text-3xl font-bold">About Me</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">I’m Ayanda Ntombela, a Business Analyst and Innovation Strategist with over a decade of experience leading projects in sustainability, technology, and global development.</p>
        <h2 className="mt-8 text-2xl font-semibold">Volunteering</h2>
        <ul className="list-disc list-inside mt-3 text-gray-600 dark:text-gray-300">
          <li>Mentor for aspiring entrepreneurs in sustainability sectors</li>
          <li>Community tech workshops for digital literacy</li>
        </ul>
        <h2 className="mt-8 text-2xl font-semibold">Hobbies & Photography</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">Photography, cooking, and a large personal book collection. Photos and book highlights will be showcased here.</p>
      </section>
    </Layout>
  )
}
