import Link from 'next/link'
import { useApp } from '../lib/AppContext'
export default function Navbar(){ 
  const { dark, setDark } = useApp()
  return (
    <header className="bg-white dark:bg-slate-900 shadow">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center space-x-3">
          <div className="text-xl font-bold">Ayanda Ntombela</div>
          <div className="text-sm text-gray-500 hidden sm:block">Business Analyst • Innovation Strategist</div>
        </div>
        <nav className="space-x-4">
          <Link href='/' className="text-sm link">Home</Link>
          <Link href='/projects' className="text-sm link">Projects</Link>
          <Link href='/about' className="text-sm link">About</Link>
          <Link href='/contact' className="text-sm link">Contact</Link>
          <button onClick={()=>setDark(!dark)} className="ml-2 px-3 py-1 rounded bg-gray-100 dark:bg-gray-800">{dark? 'Light':'Dark'}</button>
        </nav>
      </div>
    </header>
  )
}
