export type Rank = 'Bronze' | 'Prata' | 'Ouro' | 'Platina' | 'Diamante' | 'Rubi';

export interface Question {
  id: string;
  type: 'teorica' | 'interativa' | 'exercicio';
  text: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface Block {
  id: string;
  title: string;
  description: string;
  iconId: string;
  questions: Question[];
}

export interface AnswerRecord {
  blockId: string;
  questionId: string;
  isCorrect: boolean;
  xpEarned: number;
}

export interface GameState {
  xp: number;
  completedBlocks: string[];
  answers: AnswerRecord[];
}
