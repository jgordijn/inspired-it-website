/** Copy that the current site already uses, in one place so that all variants tell the same story. */

export const LINKEDIN = 'https://www.linkedin.com/in/jeroengordijn/';
export const GITHUB = 'https://github.com/jgordijn';
export const EMAIL = 'jeroen@inspired-it.nl';
export const AI_TEAM = 'https://the-ai-team.dev';
export const JD = 'https://aishepherd.nl';

export const MISSION =
  "Working as a consultant since 2005, I've had the opportunity to see many different companies and work within diverse domains. I combine software architecture design with hands-on delivery, helping clients build the systems they envision.";

export const FOCUS =
  'Today my focus is on being an AI development advocate: keeping pace with the rapid change in the AI landscape, applying practical AI capabilities in my day-to-day work, and helping the teams around me grow with these new tools.';

export const OFFER =
  'I can help your team learn to work effectively with AI development tools. I also provide consulting services for software architecture and implementation.';

export interface Service {
  title: string;
  text: string;
}

export const SERVICES: Service[] = [
  {
    title: 'AI-assisted development',
    text: 'Practical guidance on integrating AI assistants into your daily coding practice.',
  },
  {
    title: 'Technical team leadership',
    text: 'Mentoring and leadership for development teams: processes, standards and continuous improvement.',
  },
  {
    title: 'Architecture consultation',
    text: 'Scalable, maintainable systems that grow with your business, from monoliths to microservices.',
  },
  {
    title: 'Code review & optimization',
    text: 'Reviews of your codebase for quality and performance, with recommendations you can act on.',
  },
];

export interface Job {
  client: string;
  role: string;
  period: string;
  text: string;
}

export const JOBS: Job[] = [
  {
    client: 'Ahold Delhaize',
    role: 'Senior Software Developer & AI Development Advocate',
    period: '2025 – now',
    text: 'Building the Gambit ad platform and helping developers get more out of AI tools.',
  },
  {
    client: 'DHL Parcel Nederland',
    role: 'Senior Software Developer',
    period: '2022 – 2025',
    text: 'Designed and developed the Track & Trace system. Member of the architecture team.',
  },
  {
    client: 'bol.com',
    role: 'Software Architect & Tech Lead',
    period: '2021 – 2022',
    text: 'A new event-driven architecture that processes thousands of offer changes per second.',
  },
  {
    client: 'Port of Rotterdam',
    role: 'Software Architect / Senior Developer',
    period: '2018 – 2019',
    text: 'A platform for railway transport to the port, with one integrated view for all parties.',
  },
];
