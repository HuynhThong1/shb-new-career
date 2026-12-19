/** Every navigation slides the new page in, as in the prototype. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <main className="page-enter">{children}</main>;
}
