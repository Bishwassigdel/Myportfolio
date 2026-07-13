export default function Footer() {
  return (
    <footer className="relative z-[2] text-center py-8 px-6 md:px-[60px] border-t border-[var(--border)] text-[var(--muted)] text-sm font-mono">
      <p>
        Designed &amp; built by{" "}
        <span style={{ color: "var(--accent)" }}>Bishwas Sigdel</span> · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
