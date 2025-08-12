export default function Footer(){ 
  return (
    <footer className="mt-12 py-6 text-center text-sm text-gray-500">
      <div>© {new Date().getFullYear()} Ayanda Ntombela</div>
      <div className="mt-2 space-x-3">
        <a href="mailto:ayanda.ntombela@posteo.net" className="link">Email</a>
        <a href="tel:+4915738948062" className="link">Phone</a>
        <a href="https://www.linkedin.com/in/ayanda-ntombela-2210108/" target="_blank" rel="noreferrer" className="link">LinkedIn</a>
      </div>
    </footer>
  )
}
