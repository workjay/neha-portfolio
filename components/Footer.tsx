export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-fgMuted">
      © {year} Neha Bera · Ahmedabad, India
    </footer>
  );
}
