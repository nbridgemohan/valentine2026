'use client'

import { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'

const QUESTIONS = [
  "Will you be my Valentine? 💖",
  "Are you sure you don't want to be my Valentine? 🥺",
  "Pretty please with a cherry on top? 🍒",
  "What if I bring chocolate? 🍫",
  "I promise to share my candy hearts! 💝",
  "Last chance... will you be mine? 💕",
]

export default function ValentineCard() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [noClickCount, setNoClickCount] = useState(0)
  const [isAccepted, setIsAccepted] = useState(false)
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({})
  const [yesButtonSize, setYesButtonSize] = useState(1)
  const [isShaking, setIsShaking] = useState(false)
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([])
  const noButtonRef = useRef<HTMLButtonElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleYesClick = () => {
    setIsAccepted(true)

    // Trigger confetti
    const duration = 5000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 }

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min
    }

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#FFB6C1', '#FF69B4', '#FF1493', '#FFF0F5'],
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#FFB6C1', '#FF69B4', '#FF1493', '#FFF0F5'],
      })
    }, 250)

    // Trigger floating hearts
    triggerHeartExplosion()
  }

  const triggerHeartExplosion = () => {
    const hearts = []
    for (let i = 0; i < 20; i++) {
      hearts.push({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 50,
      })
    }
    setFloatingHearts(hearts)

    setTimeout(() => {
      setFloatingHearts([])
    }, 3000)
  }

  const handleNoClick = () => {
    const newCount = noClickCount + 1
    setNoClickCount(newCount)

    // Shake animation
    setIsShaking(true)
    setTimeout(() => setIsShaking(false), 300)

    // Make Yes button bigger
    setYesButtonSize(prev => prev + 0.15)

    // Progress to next question if available
    if (questionIndex < QUESTIONS.length - 1) {
      setQuestionIndex(questionIndex + 1)
    }

    // Apply progressive difficulty to No button
    applyNoButtonDifficulty(newCount)
  }

  const applyNoButtonDifficulty = (count: number) => {
    const cardRect = cardRef.current?.getBoundingClientRect()
    if (!cardRect) return

    const newStyle: React.CSSProperties = {}

    switch (count) {
      case 1:
        // Shrink slightly
        newStyle.transform = 'scale(0.9)'
        break
      case 2:
        // Shrink more and move
        newStyle.transform = 'scale(0.8)'
        newStyle.position = 'relative'
        newStyle.left = '20px'
        break
      case 3:
        // Even smaller and random position
        newStyle.transform = 'scale(0.7) rotate(10deg)'
        newStyle.position = 'relative'
        newStyle.left = '-30px'
        newStyle.top = '10px'
        break
      case 4:
        // Very small
        newStyle.transform = 'scale(0.6) rotate(-15deg)'
        newStyle.position = 'relative'
        newStyle.left = '40px'
        newStyle.top = '-5px'
        break
      case 5:
        // Tiny and faded
        newStyle.transform = 'scale(0.5) rotate(20deg)'
        newStyle.opacity = '0.7'
        newStyle.position = 'relative'
        newStyle.left = '-50px'
        newStyle.top = '15px'
        break
      default:
        // Maximum difficulty - very tiny and faded
        newStyle.transform = 'scale(0.4) rotate(-25deg)'
        newStyle.opacity = '0.5'
        newStyle.position = 'relative'
        newStyle.left = `${Math.random() * 60 - 30}px`
        newStyle.top = `${Math.random() * 30 - 15}px`
        break
    }

    setNoButtonStyle(newStyle)
  }

  const handleNoHover = () => {
    if (noClickCount >= 3) {
      // Button runs away on hover
      const newStyle: React.CSSProperties = {
        ...noButtonStyle,
        left: `${Math.random() * 100 - 50}px`,
        top: `${Math.random() * 60 - 30}px`,
        transition: 'all 0.3s ease-out'
      }
      setNoButtonStyle(newStyle)
    }
  }

  if (isAccepted) {
    return (
      <div ref={cardRef} className="relative">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center max-w-md mx-auto border-4 border-valentine-pink">
          <h1 className="text-4xl md:text-5xl font-bold text-valentine-dark mb-4 animate-pulse">
            YAY! 🎉
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 mb-6">
            You're my Valentine! 💖
          </p>
          <div className="text-6xl animate-bounce-slow">
            💕
          </div>
        </div>

        {/* Floating Hearts */}
        {floatingHearts.map(heart => (
          <div
            key={heart.id}
            className="fixed text-4xl heart-float pointer-events-none"
            style={{
              left: `${heart.x}%`,
              top: '50%',
              animationDelay: `${Math.random() * 0.5}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>
    )
  }

  return (
    <div ref={cardRef} className="relative">
      <div
        className={`bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center max-w-md mx-auto border-4 border-valentine-pink transition-all duration-300 ${
          isShaking ? 'shake' : ''
        }`}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 leading-relaxed">
          {QUESTIONS[questionIndex]}
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center relative min-h-[80px]">
          {/* Yes Button */}
          <button
            onClick={handleYesClick}
            className="bg-valentine-dark hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-valentine-pink z-10"
            style={{
              transform: `scale(${yesButtonSize})`,
              transition: 'transform 0.3s ease',
            }}
            aria-label="Yes, I will be your Valentine"
          >
            ❤️ Yes
          </button>

          {/* No Button */}
          <button
            ref={noButtonRef}
            onClick={handleNoClick}
            onMouseEnter={handleNoHover}
            className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-gray-400"
            style={{
              ...noButtonStyle,
              transition: noButtonStyle.transition || 'all 0.3s ease',
            }}
            aria-label="No, decline Valentine's request"
          >
            😢 No
          </button>
        </div>

        {noClickCount > 0 && (
          <p className="mt-6 text-sm text-gray-500 italic">
            {noClickCount === 1 && "The panda looks sad... 🥺"}
            {noClickCount === 2 && "Are you sure? The panda misses you... 💔"}
            {noClickCount === 3 && "The button is getting shy... 🙈"}
            {noClickCount >= 4 && "It's playing hard to get now! 😅"}
          </p>
        )}
      </div>
    </div>
  )
}
