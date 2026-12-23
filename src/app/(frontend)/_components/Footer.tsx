export function Footer({ brand, address, socials }: { brand: string; address?: string | null; socials?: { label: string; url: string }[] | null }) {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <span className="h brand-sm">{brand}</span>
        <span>© {new Date().getFullYear()} {brand}{address ? ` · ${address}` : ''}</span>
        <span className="footer-links">
          {socials?.map((s) => <a key={s.url} href={s.url} rel="noopener noreferrer">{s.label}</a>)}
        </span>
      </div>
    </footer>
  )
}
