// The text styles shared by the privacy policy and its earlier versions.

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-heading text-night mt-12 mb-4">{children}</h2>
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[50ch] font-body text-body text-night/75 leading-relaxed mb-4">{children}</p>
}

export function LI({ children }: { children: React.ReactNode }) {
  return <li className="max-w-[48ch] font-body text-body text-night/75 leading-relaxed mb-3">{children}</li>
}
