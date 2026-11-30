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
  
  function validateGuess() {
        setGameState(prev => {
            if (
                prev.currentGuess.length !== prev.wordLength ||
                prev.activeRow >= prev.guesses
            ) {
                return prev;
            }

            const target = prev.targetWord.split("");
            const remaining = [...target];

            let correct = 0;
            let present = 0;
            let wrong = 0;

            for (let i = 0; i < prev.currentGuess.length; i++) {
                if (prev.currentGuess[i] === target[i]) {
                    correct++;
                    remaining[i] = "";
                }
            }

            for (let i = 0; i < prev.currentGuess.length; i++) {
                if (prev.currentGuess[i] === target[i]) continue;

                const index = remaining.indexOf(prev.currentGuess[i]);

                if (index !== -1) {
                    present++;
                    remaining[index] = "";
                } else {
                    wrong++;
                }
            }

            return {
                ...prev,
                guessHistory: [
                    ...prev.guessHistory,
                    {
                        id: prev.activeRow,
                        guess: prev.currentGuess,
                        guessStats: {
                            correct,
                            present,
                            wrong
                        }
                    }
                ],
                activeRow: prev.activeRow + 1,
                currentGuess: []
            };
    });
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
          {Array.from(Array(gameState.guesses)).map((_, index)=>{

            const historyItem = gameState.guessHistory[index];
            const guess = historyItem?.guess ?? (index === gameState.activeRow ? gameState.currentGuess : []);

            return (
            <WordRow 
              key={index} 
              wordLength={gameState.wordLength} 
              guess={guess}
              guessStats={historyItem?.guessStats}
            />
            )
          }
          )}
        </section>
      </main>
    </>
  )
}

export default App
