export default function Nav(){
  const Link = (props) => <a {...props} className="hover:opacity-70 transition-colors" />;
  return (
    <header className="sticky top-0 z-50 bg-cream/85 backdrop-blur border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="font-extrabold text-xl text-[#c93e32]">Dana Point Disco</div>
        <nav className="hidden md:flex gap-6 text-[15px]">
          <Link href="#home">Home</Link>
          <Link href="#packages">Packages</Link>
          <Link href="#whatis">What’s a Silent Disco?</Link>
          <Link href="#events">Events</Link>
          <Link href="#quote">Request a Quote</Link>
          <Link href="#contact">Contact Us</Link>
          <Link href="#about">About Us</Link>
        </nav>
      </div>
    </header>
  );
}
