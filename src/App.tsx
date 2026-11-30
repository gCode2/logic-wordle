import { useEffect, useState } from 'react'
import './App.css'
import WordRow from './components/WordRow';
import type { GameStateType } from './types/types';

const WORDS = [
  "APPLE",
  "BISON",
  "CHUNK",
  "DROPS",
  "ELVES",
  "FIGHT",
  "GNOME",
  "HONKS"
]


function getRandomWord(){
  return WORDS[Math.floor(Math.random()*WORDS.length)]
}

const INIT_SETTINGS = {
  guesses: 8,
  wordLength: 5,
  guessHistory: [],
  currentGuess: [],
  activeRow: 0,
  targetWord: getRandomWord()
}



function App() {
  const [gameState, setGameState] = useState<GameStateType>(INIT_SETTINGS);
  
  function validateGuess(){
    setGameState(prev=>{
      if(prev.currentGuess.length !== prev.wordLength){
        return prev
      }
      if(prev.activeRow >= prev.guesses){
        return prev;
      }
      return {
        ...prev,
        guessHistory: [
          ...prev.guessHistory,
          {
            id: prev.activeRow,
            guess: prev.currentGuess
          }
        ],
        activeRow: prev.activeRow + 1,
        currentGuess: []
      }
    })
    
    //fetch words from selected in-game language (PL/EN)
  }

  function handleKeyDown(e: KeyboardEvent): void{
    if(e.key==="Enter"){
      validateGuess();
      return;
    }
    setGameState(prev=>{
      if(e.key === "Backspace"){
        return {
          ...prev,
          currentGuess: prev.currentGuess.slice(0, -1)
        };
      }
      if (!/^[a-zA-Z]$/.test(e.key)) {
        return prev;
      }
      if (prev.currentGuess.length >= prev.wordLength) {
        return prev;
      }
      return {
        ...prev,
        currentGuess: [...prev.currentGuess, e.key.toUpperCase()]
      };
    })
  }
  
  useEffect(()=>{
    window.addEventListener("keydown", handleKeyDown);
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    }
  }, [])

  return (
    <>
      <main className="flex flex-col justify-center items-center text-center gap-3 h-screen">
        <section className="flex flex-col gap-2">
          <span className="text-3xl font-bold">
            Logic Wordle
          </span>
          <span className="text-lg">
            A logic-based, Wordle-inspired word puzzle. Try it out.
          </span>
        </section>
        <section className="flex flex-col gap-1">
          {Array.from(Array(gameState.guesses)).map((_, index)=>(

            <WordRow 
              key={index} 
              wordLength={gameState.wordLength} 
              guess={
                index < gameState.activeRow ? gameState.guessHistory[index].guess : index===gameState.activeRow ? gameState.currentGuess : []
              }
            />

          ))}
        </section>
      </main>
    </>
  )
}

export default App
