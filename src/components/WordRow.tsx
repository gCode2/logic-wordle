import type { WordRowProps } from "../types/types";
import LetterBox from "./LetterBox";
import WordSuggestionRow from "./WordSuggestionRow";

function WordRow({wordLength, guess, guessStats}:WordRowProps){
    return (
        <div className="flex flex-row gap-1">
            {
                Array.from(Array(wordLength)).map((_, index)=>(
                    <LetterBox key={index} letter={guess[index] ?? ''}/>
                ))
            }
            
            <WordSuggestionRow guessStats={guessStats ?? {correct: 0, present:0, wrong: 0}}/>
            
            
        </div>
    )
}
export default WordRow;