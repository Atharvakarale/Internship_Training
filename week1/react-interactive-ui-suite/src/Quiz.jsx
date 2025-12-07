// import { useState } from 'react'

// const QUESTIONS = [
//   { q: 'What is React?', a: 'Library' },
//   { q: 'Who created React?', a: 'Facebook' },
//   { q: 'JSX stands for?', a: 'JavaScript XML' }
// ]

// export default function Quiz() {
//   const [index, setIndex] = useState(0)
//   const [score, setScore] = useState(0)

//   const answer = (ans) => {
//     if (ans === QUESTIONS[index].a) setScore(score + 1)
//     setIndex(index + 1)
//   }

//   if (index >= QUESTIONS.length)
//     return <div className="card">✅ Score: {score} / {QUESTIONS.length}</div>

//   return (
//     <div className="card">
//       <p>{QUESTIONS[index].q}</p>
//       <button onClick={() => answer(QUESTIONS[index].a)}>Correct</button>
//       <button className="secondary" onClick={() => answer('wrong')}>Wrong</button>
//     </div>
//   )
// }


import { useState } from 'react'

const QUESTIONS = [
  {
    question: 'What is React?',
    options: ['Framework', 'Library', 'Language', 'Database'],
    answer: 'Library'
  },
  {
    question: 'Who created React?',
    options: ['Google', 'Facebook', 'Microsoft', 'Amazon'],
    answer: 'Facebook'
  },
  {
    question: 'JSX stands for?',
    options: [
      'Java Syntax Extension',
      'JavaScript XML',
      'JSON XML',
      'Java React Syntax'
    ],
    answer: 'JavaScript XML'
  }
]

export default function Quiz() {
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (selected) => {
    if (selected === QUESTIONS[current].answer) {
      setScore(score + 1)
    }

    const next = current + 1
    if (next < QUESTIONS.length) {
      setCurrent(next)
    } else {
      setShowResult(true)
    }
  }

  if (showResult) {
    return (
      <div className="card">
        <h3>✅ Quiz Completed</h3>
        <p>
          Your Score: <strong>{score}</strong> / {QUESTIONS.length}
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3>
        Question {current + 1} of {QUESTIONS.length}
      </h3>

      <p>{QUESTIONS[current].question}</p>

      <div className="options">
        {QUESTIONS[current].options.map((option) => (
          <button
            key={option}
            className="option"
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}
