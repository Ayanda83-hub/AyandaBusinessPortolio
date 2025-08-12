import { createContext, useContext, useEffect, useState } from 'react'

const AppCtx = createContext()

export function AppProvider({ children }) {
  const [dark, setDark] = useState(false)
  const [likes, setLikes] = useState({})
  const [bookmarks, setBookmarks] = useState({})
  const [recent, setRecent] = useState([])

  useEffect(() => {
    try {
      const s = localStorage.getItem('ayanda_app_v1')
      if (s) {
        const p = JSON.parse(s)
        setDark(p.dark || false)
        setLikes(p.likes || {})
        setBookmarks(p.bookmarks || {})
        setRecent(p.recent || [])
      }
    } catch(e){}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('ayanda_app_v1', JSON.stringify({ dark, likes, bookmarks, recent }))
    } catch(e){}
  }, [dark, likes, bookmarks, recent])

  const toggleLike = (slug) => setLikes(prev => ({ ...prev, [slug]: !prev[slug] }))
  const toggleBookmark = (slug) => setBookmarks(prev => ({ ...prev, [slug]: !prev[slug] }))
  const markViewed = (slug) => setRecent(prev => [slug, ...prev.filter(s=>s!==slug)].slice(0,6))

  return (
    <AppCtx.Provider value={{ dark, setDark, likes, toggleLike, bookmarks, toggleBookmark, recent, markViewed }}>
      {children}
    </AppCtx.Provider>
  )
}

export const useApp = () => useContext(AppCtx)
