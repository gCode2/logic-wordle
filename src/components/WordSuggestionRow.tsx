import type {WordSuggestionRowProps } from "../types/types";

function WordSuggestionRow({guessStats}: WordSuggestionRowProps){
    
    return (
        <div className="flex flex-row gap-1">
            <div className="bg-green-500 w-8 h-8 rounded text-white flex flex-col justify-center items-center text-center font-bold font-[Helvetica]">
                {guessStats.correct}
            </div>
            <div className="bg-yellow-500 w-8 h-8 rounded text-white flex flex-col justify-center items-center text-center font-bold font-[Helvetica]">
                {guessStats.present}
            </div>
            <div className="bg-red-500 w-8 h-8 rounded text-white flex flex-col justify-center items-center text-center font-bold font-[Helvetica]">
                {guessStats.wrong}
            </div>
        </div>
    )
}
export default WordSuggestionRow;