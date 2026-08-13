export const skills = [
  'Linux', 'Bash', 'Computer Networking', 'Cryptography',
  'Python', 'Wireshark', 'Nmap', 'CTFs',
  'Git', 'Cybersecurity', 'Privacy', 'Open Source',
  'Arch Linux', 'Markdown', 'Problem Solving',
];

export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
