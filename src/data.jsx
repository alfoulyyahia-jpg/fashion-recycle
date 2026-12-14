import { createContext, useContext, useState } from 'react'
export const items = [
  { id: 1, img: '/images/jacket.jpg', type: 'Buy', title: 'Vintage denim jacket', brand: "Levi's", size: 'M', cond: 'Very good', cat: 'Outerwear', price: 38, seller: 'Jordan Lee' },
  { id: 2, img: '/images/knit.jpg', type: 'Exchange', title: 'Cream cotton knit', brand: 'COS', size: 'S', cond: 'Like new', cat: 'Knitwear', price: 0, seller: 'Alex Rivera' },
  { id: 3, img: '/images/cargos.jpg', type: 'Buy', title: 'Olive utility cargos', brand: 'Carhartt', size: '32', cond: 'Good', cat: 'Bottoms', price: 46, seller: 'Maya Chen' },
  { id: 4, img: '/images/tote.jpg', type: 'Donate', title: 'Everyday canvas tote', brand: 'Unbranded', size: 'One size', cond: 'Good', cat: 'Accessories', price: 0, seller: 'Sam Torres' },
]
export const priceLabel = (i) => (i.type === 'Buy' ? `$${i.price}` : i.type === 'Exchange' ? 'Swap only' : 'Free')
const Fav = createContext()
export const FavProvider = ({ children }) => {
  const [ids, set] = useState(() => { try { return JSON.parse(localStorage.getItem('fav')) || [2, 1] } catch { return [2, 1] } })
  const toggle = (id) => set((p) => { const n = p.includes(id) ? p.filter((x) => x !== id) : [...p, id]; try { localStorage.setItem('fav', JSON.stringify(n)) } catch {} return n })
  return <Fav.Provider value={[ids, toggle]}>{children}</Fav.Provider>
}
export const useFav = () => useContext(Fav)
