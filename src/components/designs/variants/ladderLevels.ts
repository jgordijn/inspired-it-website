/** The levels from the articles "The AI Coding Ladder" and "Level 7: The Team Captain", shortened. */
export interface Level {
  name: string;
  summary: string;
  context: string;
  good: string;
  bad: string;
  /** Article that helps the reader to climb to the next level. */
  read: string;
  /** Solid colour of the step and its text colour. */
  colour: string;
  ink: string;
}

export const LEVELS: Level[] = [
  {
    name: 'The Purist',
    summary: 'No AI. It is just you, the blinking cursor and Stack Overflow.',
    context: 'None. The computer knows nothing about what you want.',
    good: 'You know exactly how every single line of code works.',
    bad: 'You spend hours searching for a solution to a small problem.',
    read: 'demystifying-the-agent',
    colour: 'bg-[#f58f5b]',
    ink: 'text-[#1a1440]',
  },
  {
    name: 'The Copy-Paster',
    summary: 'You ask a chatbot for a piece of code and paste the answer.',
    context: 'Only what you tell it. It does not know your whole codebase.',
    good: 'A better Stack Overflow, with answers tailored to your problem.',
    bad: 'You switch between your browser and your code constantly.',
    read: 'the-death-of-the-ide',
    colour: 'bg-[#fbb95c]',
    ink: 'text-[#1a1440]',
  },
  {
    name: 'The Autocompleter',
    summary: 'The AI lives in your editor and guesses what you want to type next.',
    context: 'The current file and the open tabs.',
    good: 'You do not have to leave your editor, and it saves typing.',
    bad: 'You accept a suggestion because it looks right. Later you find out it is wrong.',
    read: 'the-ai-coding-ladder',
    colour: 'bg-[#fddc86]',
    ink: 'text-[#1a1440]',
  },
  {
    name: 'The Inline Editor',
    summary: 'You highlight code and tell the AI: “Simplify this.”',
    context: 'The selected code and the files around it.',
    good: 'Fast cleanup. The AI can now change code, not only add code.',
    bad: 'It fixes the function, but might break the code that uses it.',
    read: 'creating-games-with-my-son',
    colour: 'bg-[#a9dbe8]',
    ink: 'text-[#1a1440]',
  },
  {
    name: 'The Prompt Coder',
    summary: 'You describe what you want, and the AI builds it across many files.',
    context: 'The whole project.',
    good: 'You make big changes across 20 files in minutes.',
    bad: 'One misunderstanding puts bad code in many files.',
    read: 'the-reviewer',
    colour: 'bg-[#6db9ee]',
    ink: 'text-[#1a1440]',
  },
  {
    name: 'The Agentic Coder',
    summary: 'The AI compiles, runs tests and uses a browser to see its own result.',
    context: 'The project and all the tools you gave it.',
    good: 'It checks if the code works, and it follows the rules you set.',
    bad: 'Without clear instructions it can try the same wrong fix over and over.',
    read: 'my-ai-workflow',
    colour: 'bg-[#2f6fe0]',
    ink: 'text-white',
  },
  {
    name: 'The Architect',
    summary: 'You write a clear plan. The AI figures out the steps to get there.',
    context: 'The project, the tools and the plan.',
    good: 'You think about what the code should do, not about how to write it.',
    bad: 'Bad plan = bad code. Good plans take time and effort.',
    read: 'level-7-the-team-captain',
    colour: 'bg-[#2b43b8]',
    ink: 'text-white',
  },
  {
    name: 'The Team Captain',
    summary: 'You lead a team of agents. Each one has its own role, character and memory.',
    context: 'Knowledge that the whole team collects over time.',
    good: 'Agents help each other. Only blocking issues come back to you.',
    bad: 'This is new ground. I am still discovering what works and what does not.',
    read: 'the-year-pull-requests-died',
    colour: 'bg-[#1d1f6e]',
    ink: 'text-white',
  },
];
