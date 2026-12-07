import { useState, useEffect } from 'react'
import './App.css'
import JobCard from './components/JobCard'

const ITEM_PER_PAGE = 6

function App() {
  const [items, setItems] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [loading, setLoading] = useState(false)
  const [itemIds, setItemIds] = useState([])

  function formateDate(timestamp) {
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  useEffect(() => {
    setLoading(true)
    async function fetchItemIds() {
      const response = await fetch('https://hacker-news.firebaseio.com/v0/jobstories.json')
      const data = await response.json()
      setItemIds(data)
      await fetchMoreItems(data, 0)
      setLoading(false)
    }
    fetchItemIds()
  }, [])


  async function fetchMoreItems(ids = itemIds, page = currentPage) {
    debugger

    setLoading(true)
    const start = page * ITEM_PER_PAGE
    const end = start + ITEM_PER_PAGE
    const points = ids.slice(start, end).map(id => `https://hacker-news.firebaseio.com/v0/item/${id}.json`)
    const responses = await Promise.all(points.map((point) => fetch(point)));
    const data = await Promise.all(responses.map((response) => response.json()));
    setItems(prevItems => [...prevItems, ...data])
    setCurrentPage(prevPage => prevPage + 1)
    setLoading(false)
  }

  return (
    <div className="App">
      <div className="main-container">
        <h1 className="main-title">
          Hacker News Job Board
        </h1>

        <div className="items-container">
          <div>
            {items.map(item => (
              <JobCard
                key={item.id}
                title={item.title}
                by={item.by}
                time={formateDate(item.time)}
                url={item.url}
              />
            ))}
          </div>

          {loading && <h2>Loading...</h2>}

          {!loading && (
            <button
              onClick={() => fetchMoreItems()}
              disabled={loading}
            >
              Load More
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
