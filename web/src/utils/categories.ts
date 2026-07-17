export const CATEGORIES = [
    'Javascript',
    'React',
    'Tailwind CSS',
    'Node.js',
] as const;

export type Category = (typeof CATEGORIES)[number];