export type GuessStats = {
    correct: number;
    present: number;
    wrong: number;
};

export type GuessHistoryItem = {
    id: number;
    guess: string[];
    guessStats: GuessStats;
};

export type GameStateType = {
    guesses: number;
    wordLength: number;
    guessHistory: GuessHistoryItem[];
    currentGuess: string[];
    activeRow: number;
    targetWord: string;
};

export interface WordRowProps {
    wordLength: number;
    guess: string[];
    guessStats?: GuessStats;
}

export interface LetterBoxProps {
    letter: string;
}

export interface WordSuggestionRowProps {
    guessStats: GuessStats;
}