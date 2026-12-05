import { useState } from 'react'
import './App.css'
import { HeartIcon, SpinnerIcon } from './icons'

function App() {

  const [isLoading, setIsLoading] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [error, setError] = useState(null)

  async function handleLikeClick() {
    setIsLoading(true)
    setError(null)

    const response = await fetch('https://questions.greatfrontend.com/api/questions/like-button', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        action: isLiked ? 'unlike' : 'like'
      })
    });
    const data = await response.json();
    debugger
    if (data.message === 'Success!') {
      setIsLiked(!isLiked)
    } else {
      setError(data.message);
    }
    setIsLoading(false)
  }

  return (
    <div className="App">
      <button className={isLiked ? "like-button" : ""} onClick={handleLikeClick}>
        {isLoading ? <SpinnerIcon /> : <HeartIcon />} {isLiked ? 'Unlike' : 'Like'}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default App
