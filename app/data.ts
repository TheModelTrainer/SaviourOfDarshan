export interface Chapter {
  id: string;
  title: string;
  file: string;
}

export interface Subject {
  id: string;
  name: string;
  fullName: string;
  emoji: string;
  color: string;
  bgColor: string;
  chapters: Chapter[];
}

export const subjects: Subject[] = [
  {
    id: 'atcc',
    name: 'ATCC',
    fullName: 'Automata Theory & Compiler Construction',
    emoji: '⚙️',
    color: '#4361ee',
    bgColor: '#eef2ff',
    chapters: [
      { id: 'atcc_1', title: 'Unit 1 – Introduction to compiler, Regular Languages & Lexical Analysis', file: '/atcc/atcc_1.html' },
      { id: 'atcc_2', title: 'Unit 2 – Context-Free Grammars & Parsing', file: '/atcc/atcc_2.html' },
      { id: 'atcc_3', title: 'Unit 3 – Syntax-Directed Translation & Intermediate Code Generation', file: '/atcc/atcc_3.html' },
      { id: 'atcc_4', title: 'Unit 4 – Code Optimization, Runtime Environments & Code generation', file: '/atcc/atcc_4.html' },
      { id: 'atcc_5', title: 'Unit 5 – Pushdown Automata, Turing Machines & Computability Theory', file: '/atcc/atcc_5.html' },
    ]
  },
  {
    id: 'awt',
    name: 'AWT',
    fullName: 'Advanced Web Technology',
    emoji: '🌐',
    color: '#7c3aed',
    bgColor: '#f5f3ff',
    chapters: [
      { id: 'awt_1', title: 'Unit 1 – Hooks in React', file: '/awt/awt_1.html' },
      { id: 'awt_2', title: 'Unit 2 – State management and Web Sockets in React', file: '/awt/awt_2.html' },
    ]
  },
  {
    id: 'os',
    name: 'OS',
    fullName: 'Operating Systems',
    emoji: '🖥️',
    color: '#0891b2',
    bgColor: '#ecfeff',
    chapters: [
      { id: 'os_1', title: 'Unit 1 – Introduction to Operating Systems', file: '/os/os_1.html' },
      { id: 'os_2', title: 'Unit 2 – Process & Thread Management', file: '/os/os_2.html' },
      { id: 'os_3', title: 'Unit 3 – Interprocess Communication', file: '/os/os_3.html' },
      { id: 'os_4', title: 'Unit 4 – Memory Management', file: '/os/os_4.html' },
      { id: 'os_5', title: 'Unit 5 – I/O & File Management', file: '/os/os_5.html' },
    ]
  },
  {
    id: 'foa',
    name: 'FOA',
    fullName: 'Fundamentals of Accounting',
    emoji: '📊',
    color: '#059669',
    bgColor: '#ecfdf5',
    chapters: [
      { id: 'foa_1', title: 'Unit 1 – Introduction to Accounting', file: '/foa/foa_1.html' },
      { id: 'foa_2', title: 'Unit 2 – Recording of Business Transactions', file: '/foa/foa_2.html' },
      { id: 'foa_3', title: 'Unit 3 – Trial Balance & Valuation of Inventory', file: '/foa/foa_3.html' },
      { id: 'foa_4', title: 'Unit 4 – Financial Statements of Sole Proprietorship', file: '/foa/foa_4.html' },
      { id: 'foa_5', title: 'Unit 5 – Final Accounts of Companies', file: '/foa/foa_5.html' },
    ]
  },
  {
    id: 'ml_dl',
    name: 'ML & DL',
    fullName: 'Machine Learning & Deep Learning',
    emoji: '🧠',
    color: '#ea580c',
    bgColor: '#fff7ed',
    chapters: [
      { id: 'ml_dl_3', title: 'Unit 3 – Clustering Study Guide', file: '/ml_dl/ml_dl_3.html' },
    ]
  },
];

export const totalChapters = subjects.reduce((acc, s) => acc + s.chapters.length, 0);
