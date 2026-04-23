function App() {
  // Init Lucide icons after initial mount + on any DOM change of SVG placeholders
  React.useEffect(() => {
    const run = () => window.lucide && window.lucide.createIcons();
    run();
    // re-run periodically for React-added icons
    const t = setInterval(run, 800);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <ScrollProgress />
      <BgScene />
      <TopNav />
      <main>
        <Hero />
        <Overview />
        <Transfers />
        <Law2026 />
        <Steps />
        <Abroad />
        <FAQ />
        <Best />
        <Strategy />
      </main>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
