import Layout from '../components/Layout'

export default function Contact(){
  return (
    <Layout>
      <section className="container py-12">
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Reach out via email or LinkedIn, or use the form below.</p>
        <form className="mt-6 max-w-lg space-y-4" onSubmit={(e)=>{ e.preventDefault(); alert('Thanks — form submission simulated in demo') }}>
          <div>
            <label className="block mb-1">Name</label>
            <input className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block mb-1">Email</label>
            <input type="email" className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block mb-1">Message</label>
            <textarea className="w-full border rounded px-3 py-2" rows="5" required></textarea>
          </div>
          <button className="btn" type="submit">Send</button>
        </form>
        <div className="mt-8 text-sm text-gray-600 dark:text-gray-300">
          <div>Email: <a className="link" href="mailto:ayanda.ntombela@posteo.net">ayanda.ntombela@posteo.net</a></div>
          <div>Phone: <a className="link" href="tel:+4915738948062">+49 157 389 48062</a></div>
          <div>LinkedIn: <a className="link" href="https://www.linkedin.com/in/ayanda-ntombela-2210108/">Profile</a></div>
        </div>
      </section>
    </Layout>
  )
}
