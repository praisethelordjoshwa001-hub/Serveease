import { useMemo, useState } from 'react'
import {
  ArrowRight, Search, MapPin, Menu, X, ShieldCheck, Clock3, Star,
  Wrench, Sparkles, Zap, Snowflake, Paintbrush, Truck, CheckCircle2,
  Phone, ChevronRight, CalendarDays, UserRound, HeartHandshake
} from 'lucide-react'

const categories = [
  { name: 'Home Cleaning', detail: 'Fresh, spotless spaces', icon: Sparkles, tone: 'mint' },
  { name: 'Plumbing', detail: 'Fix leaks & fittings', icon: Wrench, tone: 'blue' },
  { name: 'Electrical', detail: 'Safe electrical repairs', icon: Zap, tone: 'yellow' },
  { name: 'AC Repair', detail: 'Cooling made easy', icon: Snowflake, tone: 'purple' },
  { name: 'Painting', detail: 'Give walls new life', icon: Paintbrush, tone: 'pink' },
  { name: 'Moving', detail: 'Careful home shifting', icon: Truck, tone: 'orange' },
]

const professionals = [
  { name: 'Arun Kumar', role: 'Home cleaning specialist', rating: '4.9', jobs: '320+ jobs', price: '₹499', initials: 'AK', color: 'avatar-green', tag: 'Top rated', category: 'Home Cleaning' },
  { name: 'Vijay Services', role: 'Licensed electrician', rating: '4.8', jobs: '260+ jobs', price: '₹299', initials: 'VS', color: 'avatar-blue', tag: 'Verified', category: 'Electrical' },
  { name: 'Mohan Plumbing', role: 'Plumbing expert', rating: '4.9', jobs: '190+ jobs', price: '₹349', initials: 'MP', color: 'avatar-orange', tag: 'Popular', category: 'Plumbing' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [service, setService] = useState('')
  const [location, setLocation] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [booking, setBooking] = useState(null)
  const [notice, setNotice] = useState('')

  const visiblePros = useMemo(() => activeCategory === 'All'
    ? professionals
    : professionals.filter((p) => p.category === activeCategory), [activeCategory])

  const searchServices = () => {
    if (!service.trim() && !location.trim()) {
      setNotice('Enter a service or location to start your search.')
      return
    }
    const match = categories.find(c => c.name.toLowerCase().includes(service.toLowerCase()))
    if (match) setActiveCategory(match.name)
    else setActiveCategory('All')
    setNotice(`Showing available professionals${location ? ` near ${location}` : ''}.`)
    document.getElementById('professionals')?.scrollIntoView({ behavior: 'smooth' })
  }

  const startBooking = (person) => {
    setBooking(person)
    setNotice('')
  }

  const confirmBooking = () => {
    setBooking(null)
    setNotice(`Your demo booking request for ${booking.name} has been received!`)
  }

  return (
    <div className="app-shell">
      <div className="top-strip"><span><ShieldCheck size={14} /> Trusted local professionals</span><span className="top-right">Simple booking. Reliable service. <b>That's ServeEase.</b></span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="ServeEase home">
          <span className="brand-mark"><HeartHandshake size={23} /></span>
          <span>Serve<span>Ease</span><small>LOCAL SERVICES, MADE EASY</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Explore Services</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#professionals" onClick={() => setMenuOpen(false)}>Professionals</a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href="#services">Book a service <ArrowRight size={16} /></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEIGHBOURHOOD, YOUR EXPERTS</div>
            <h1>Great help is<br />closer than <em>you think.</em></h1>
            <p className="hero-copy">From everyday fixes to home makeovers, find skilled local professionals you can count on.</p>
            <div className="search-panel">
              <label><span><Search size={17} /> What service do you need?</span><input value={service} onChange={e => setService(e.target.value)} onKeyDown={e => e.key === 'Enter' && searchServices()} placeholder="e.g. Plumbing, cleaning..." /></label>
              <div className="search-divider" />
              <label><span><MapPin size={17} /> Your location</span><input value={location} onChange={e => setLocation(e.target.value)} onKeyDown={e => e.key === 'Enter' && searchServices()} placeholder="Enter your area" /></label>
              <button onClick={searchServices} className="search-button"><Search size={17} /> Find services</button>
            </div>
            {notice && <p className="notice" role="status">{notice}</p>}
            <div className="hero-trust"><div className="mini-avatars"><i>AK</i><i>VS</i><i>MP</i><b>+</b></div><span><strong>1,200+</strong> happy customers</span><span className="trust-stars">★★★★★</span><span>4.9/5 average rating</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-main">
              <div className="visual-sun" />
              <div className="house"><div className="roof" /><div className="house-body"><div className="window window-one" /><div className="window window-two" /><div className="door" /></div></div>
              <div className="plant plant-one">✦</div><div className="plant plant-two">✦</div>
              <div className="float-card card-verified"><span className="float-icon"><ShieldCheck size={19} /></span><span><b>Verified experts</b><small>Quality you can trust</small></span></div>
              <div className="float-card card-rating"><span className="rating-star"><Star size={16} fill="currentColor" /></span><span><b>4.9 / 5.0</b><small>Customer rating</small></span></div>
              <div className="visual-caption">Your home, in good hands.</div>
            </div>
          </div>
          <div className="hero-decoration">SE / 01</div>
        </section>

        <section className="stats-row">
          <div><strong>1,200<span>+</span></strong><small>Happy customers</small></div>
          <div><strong>350<span>+</span></strong><small>Verified professionals</small></div>
          <div><strong>25<span>+</span></strong><small>Service categories</small></div>
          <div><strong>4.9<span>/5</span></strong><small>Average customer rating</small></div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading"><div><div className="eyebrow">WHAT CAN WE HELP WITH?</div><h2>Services for every <em>corner</em><br className="desktop-break" /> of your life.</h2></div><a className="text-link" href="#professionals">Explore all services <ArrowRight size={17} /></a></div>
          <div className="category-grid">
            {categories.map(({ name, detail, icon: Icon, tone }) => (
              <button className={`category-card ${activeCategory === name ? 'selected' : ''}`} key={name} onClick={() => { setActiveCategory(name); document.getElementById('professionals')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <span className={`category-icon ${tone}`}><Icon size={24} /></span><span className="category-name">{name}</span><span className="category-detail">{detail}</span><span className="category-arrow"><ArrowRight size={17} /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="how-section" id="how">
          <div className="how-inner">
            <div className="how-intro"><div className="eyebrow light">A BETTER WAY TO GET THINGS DONE</div><h2>Three steps.<br /><em>Zero hassle.</em></h2><p>Getting the help you need shouldn't be hard. We've made it simple from start to finish.</p><a href="#services" className="light-link">Get started <ArrowRight size={16} /></a></div>
            <div className="steps">
              <div className="step"><span className="step-number">01</span><div className="step-icon"><Search /></div><div><h3>Find your service</h3><p>Browse services and discover the right professional for your needs.</p></div></div>
              <div className="step"><span className="step-number">02</span><div className="step-icon"><CalendarDays /></div><div><h3>Choose a time</h3><p>Pick a convenient time and send your booking request in seconds.</p></div></div>
              <div className="step"><span className="step-number">03</span><div className="step-icon"><CheckCircle2 /></div><div><h3>Relax, it's done</h3><p>Your professional takes care of the work. You enjoy the results.</p></div></div>
            </div>
          </div>
        </section>

        <section className="section professionals-section" id="professionals">
          <div className="section-heading"><div><div className="eyebrow">MEET THE PEOPLE WHO MAKE IT HAPPEN</div><h2>Local experts. <em>Real care.</em></h2><p className="section-subtitle">A few of our customer favourites, ready to help.</p></div><div className="filter-wrap"><button className={activeCategory === 'All' ? 'filter active' : 'filter'} onClick={() => setActiveCategory('All')}>All experts</button><button className="filter" onClick={() => setActiveCategory('Home Cleaning')}>Cleaning</button><button className="filter" onClick={() => setActiveCategory('Plumbing')}>Plumbing</button></div></div>
          <div className="pro-grid">
            {visiblePros.length ? visiblePros.map((p) => <article className="pro-card" key={p.name}><div className="pro-top"><div className={`pro-avatar ${p.color}`}>{p.initials}</div><span className="pro-tag"><ShieldCheck size={13} /> {p.tag}</span></div><h3>{p.name}</h3><p className="pro-role">{p.role}</p><div className="pro-meta"><span><Star size={15} fill="currentColor" /> {p.rating}</span><span>{p.jobs}</span></div><div className="pro-bottom"><div><small>Starting from</small><strong>{p.price}</strong></div><button onClick={() => startBooking(p)}>Book now <ArrowRight size={15} /></button></div></article>) : <div className="empty-state">No sample professionals in this category yet. Try another service.</div>}
          </div>
        </section>

        <section className="bottom-cta"><div className="cta-icon"><Phone size={24} /></div><div><div className="eyebrow light">NEED A HAND?</div><h2>Your to-do list called.<br /><em>We can help.</em></h2></div><a href="#services">Find your professional <ArrowRight size={17} /></a></section>
      </main>

      <footer id="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><HeartHandshake size={22} /></span><span>Serve<span>Ease</span><small>LOCAL SERVICES, MADE EASY</small></span></a><p>Making everyday living a little easier, one service at a time.</p><div className="footer-bottom"><span>© 2026 ServeEase. Frontend demonstration project.</span><span>Made with care <HeartHandshake size={14} /></span></div></footer>

      {booking && <div className="modal-backdrop" onClick={() => setBooking(null)}><div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setBooking(null)} aria-label="Close"><X /></button><div className="modal-symbol"><CalendarDays /></div><div className="eyebrow">QUICK BOOKING</div><h2 id="booking-title">Book {booking.name}</h2><p>You're requesting {booking.category.toLowerCase()} service with {booking.name}.</p><div className="booking-summary"><span>Starting price</span><strong>{booking.price}</strong></div><button className="confirm-button" onClick={confirmBooking}>Confirm demo request <ArrowRight size={17} /></button><small className="modal-note">Demo only — no real booking or payment will be made.</small></div></div>}
      {notice && !booking && <div className="toast" role="status"><CheckCircle2 size={17} /> {notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
    </div>
  )
}

export default App
