import Image from "next/image";
import MobileMenu from "./MobileMenu";
import SolarSystem from "./SolarSystem";

const communicationServices = [
  "CRM & lead management",
  "Auto dialer & IVR solutions",
  "Click-to-call & VoIP systems",
  "IP phones & call routing",
  "GSM & PRI gateway",
  "WhatsApp & SMS campaigns",
];

const infrastructureServices = [
  "Server deployment & support",
  "VMware & Proxmox virtualization",
  "Network design & security",
  "Network & server monitoring",
  "IT helpdesk & ticketing solutions",
  "Web & email hosting and migration",
  "Backup & disaster recovery",
];

const offerings = [
  { number: "01", title: "Business communication", copy: "Every conversation, connected. Build better customer experiences with calling, CRM, and messaging tools that work together." },
  { number: "02", title: "IT infrastructure", copy: "A dependable foundation for your business, from secure networks to servers, cloud, and everyday support." },
  { number: "03", title: "Ongoing support", copy: "Practical, responsive help to keep your systems steady, your team productive, and your business moving." },
];

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function BrandMark() {
  return (
    <a className="brand" href="#top" aria-label="Dialhub Technologies home">
      <Image
        className="brand-logo-image"
        src="/dialhub-logo.png"
        width={230}
        height={139}
        alt="Dialhub Technologies — Connect, Communicate, Grow"
        preload
      />
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="container nav-wrap">
          <BrandMark />
          <nav aria-label="Main navigation">
            <a href="#services">Services</a><a href="#solutions">Solutions</a><a href="#how-we-work">How we work</a><a href="#contact">Contact</a>
          </nav>
          <a className="nav-cta" href="tel:+919910080091">Let&apos;s talk <ArrowIcon /></a>
          <MobileMenu />
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Business communication & IT services</div>
            <h1>Business communication.<br /><em>IT that works.</em></h1>
            <p className="hero-lede">We bring calling, CRM, networks, hosting, and ongoing IT support together around the way your team works.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Talk to our team <ArrowIcon /></a>
              <a className="text-link" href="#services">Explore services <span>↓</span></a>
            </div>
            <div className="hero-proof"><span className="proof-dots"><i /><i /><i /></span><span>Practical advice. Thoughtful setup. Ongoing support.</span></div>
          </div>
          <SolarSystem />
        </div>
        <div className="container hero-bottom"><span>CONNECT</span><i /><span>COMMUNICATE</span><i /><span>GROW</span><span className="bottom-note">Thoughtful technology for ambitious businesses</span></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="container">
          <div className="section-intro">
            <div><div className="eyebrow"><span className="eyebrow-line" /> Core services</div><h2>Technology for<br /><em>the way you work.</em></h2></div>
            <p>Business communication and IT support, connected through one trusted technology partner.</p>
          </div>
          <div className="service-cards">
            <article className="service-card comm-card">
              <div className="card-top"><span className="card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.1A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 9.5c.7 2 2 3.3 4 4"/></svg></span><span className="card-number">01 / 02</span></div>
              <h3>CRM & business<br />communication</h3><p>Make every customer conversation count.</p>
              <ul>{communicationServices.map((item) => <li key={item}><span className="list-check">↗</span>{item}</li>)}</ul>
              <a className="card-link" href="#communications">See communication solutions <ArrowIcon /></a>
            </article>
            <article className="service-card infra-card">
              <div className="card-top"><span className="card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/></svg></span><span className="card-number">02 / 02</span></div>
              <h3>IT infrastructure<br />& support</h3><p>Keep your business running at its best.</p>
              <ul>{infrastructureServices.map((item) => <li key={item}><span className="list-check">↗</span>{item}</li>)}</ul>
              <a className="card-link" href="#infrastructure">See infrastructure services <ArrowIcon /></a>
            </article>
          </div>
        </div>
      </section>

      <section className="showcase section-pad" id="solutions">
        <div className="container">
          <div className="section-intro showcase-intro">
            <div><div className="eyebrow"><span className="eyebrow-line" /> Technology in action</div><h2>Built around the<br /><em>way you work.</em></h2></div>
            <p>From customer conversations to the systems behind them, connect the tools your business depends on every day.</p>
          </div>
          <div className="showcase-grid">
            <article className="showcase-card showcase-infrastructure">
              <Image fill sizes="(max-width: 650px) 100vw, 50vw" src="https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=1500&q=85" alt="Server racks and network equipment in a data center" />
              <div className="showcase-shade" />
              <div className="showcase-content"><span className="showcase-kicker">A STRONGER FOUNDATION</span><h3>Infrastructure<br />that stays ready.</h3><p>Servers, cloud, networks, and support designed to work together.</p><span className="showcase-tags">SERVERS <i /> CLOUD <i /> NETWORKS</span></div>
              <span className="showcase-index">01</span>
            </article>
            <article className="showcase-card showcase-communications">
              <Image fill sizes="(max-width: 650px) 100vw, 45vw" src="https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?auto=format&fit=crop&w=1200&q=85" alt="Customer support representative working at a computer with a headset" />
              <div className="showcase-shade" />
              <div className="showcase-content"><span className="showcase-kicker">BETTER CONVERSATIONS</span><h3>Every connection<br />has a purpose.</h3><span className="showcase-tags">CRM <i /> VOIP <i /> MESSAGING</span></div>
              <span className="showcase-index">02</span>
            </article>
            <article className="showcase-card showcase-support">
              <div className="support-art" aria-hidden="true">
                <svg viewBox="0 0 320 190" fill="none"><path className="support-path" d="M45 95h60m55 0h60m-115 0c0-31 25-56 56-56s56 25 56 56-25 56-56 56-56-25-56-56Z"/><circle cx="45" cy="95" r="13"/><circle cx="220" cy="95" r="13"/><rect x="129" y="64" width="62" height="62" rx="17"/><path d="M145 96h30m-15-15v30"/><circle className="support-spark" cx="270" cy="42" r="5"/><circle className="support-spark" cx="82" cy="151" r="4"/></svg>
                <span className="support-chip">Here when you need us</span>
              </div>
              <div className="support-copy"><span className="showcase-kicker">SUPPORT THAT STAYS CLOSE</span><h3>A real partner<br />for the long run.</h3><p>Responsive help for the people and systems behind your business.</p></div>
              <span className="showcase-index">03</span>
            </article>
          </div>
          <p className="image-note">Illustrative photography. Unsplash images: <a href="https://unsplash.com/photos/two-server-racks-filled-with-electronic-components-and-wires-k27hkqXuveo" target="_blank" rel="noreferrer">server infrastructure</a> and <a href="https://unsplash.com/photos/a-man-wearing-a-headset-sitting-in-front-of-a-computer-5skDrjF5EMw" target="_blank" rel="noreferrer">customer support</a>.</p>
        </div>
      </section>

      <section className="service-story communication-story" id="communications">
        <div className="container service-story-grid">
          <figure className="service-story-visual">
            <Image fill sizes="(max-width: 650px) 100vw, 50vw" src="https://images.unsplash.com/photo-1758876020967-e5a80e49463a?auto=format&fit=crop&w=1400&q=85" alt="Business professional talking on a phone while working at a laptop" />
            <figcaption><span>01 / BUSINESS COMMUNICATION</span><b>One connected customer experience.</b></figcaption>
          </figure>
          <div className="service-story-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Business communication</div>
            <h2>Make every<br />conversation <em>count.</em></h2>
            <p>Give your team a clearer way to manage calls, customer details, and follow-ups across the channels you use.</p>
            <ul className="story-list"><li>CRM and lead management</li><li>Auto dialer and IVR solutions</li><li>VoIP, IP phones, and call routing</li><li>WhatsApp and SMS campaigns</li></ul>
            <a className="button button-primary" href="#contact">Talk about communication <ArrowIcon /></a>
            <small className="story-credit">Illustrative photo by <a href="https://unsplash.com/photos/man-on-phone-working-on-laptop-in-office-g4alfdYk8hs" target="_blank" rel="noreferrer">Vitaly Gariev / Unsplash</a></small>
          </div>
        </div>
      </section>

      <section className="service-story infrastructure-story" id="infrastructure">
        <div className="container service-story-grid">
          <figure className="service-story-visual">
            <Image fill sizes="(max-width: 650px) 100vw, 50vw" src="https://images.unsplash.com/photo-1750711731797-25c3f2551ff8?auto=format&fit=crop&w=1400&q=85" alt="Network switch and ethernet cables connecting a small business network" />
            <figcaption><span>02 / IT INFRASTRUCTURE</span><b>Dependable systems, thoughtfully connected.</b></figcaption>
          </figure>
          <div className="service-story-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Infrastructure & support</div>
            <h2>A stronger base<br />for <em>what&apos;s next.</em></h2>
            <p>Keep the technology behind your business organized, supported, and ready to grow with your needs.</p>
            <ul className="story-list"><li>Server deployment and monitoring</li><li>VMware and Proxmox virtualization</li><li>Network design and security</li><li>Hosting, backup, and recovery</li></ul>
            <a className="button button-primary" href="#contact">Talk about your IT setup <ArrowIcon /></a>
            <small className="story-credit">Illustrative photo by <a href="https://unsplash.com/photos/a-network-switch-with-ethernet-cables-connected-vE5AKQRUs7c" target="_blank" rel="noreferrer">User_Pascal / Unsplash</a></small>
          </div>
        </div>
      </section>

      <section className="process section-pad" id="how-we-work">
        <div className="container">
          <div className="process-heading"><div className="eyebrow"><span className="eyebrow-line" /> A simple process</div><h2>From first conversation<br />to <em>what&apos;s next.</em></h2><p>Clear steps, sensible recommendations, and support that continues after setup.</p></div>
          <ol className="process-steps">
            <li><span className="process-step-num">01</span><span className="process-icon process-icon-chat"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M26 15a10 10 0 0 1-14.6 8.9L5 26l2.1-6.1A10 10 0 1 1 26 15Z"/><path d="M11 15h.1M16 15h.1M21 15h.1"/></svg></span><h3>We listen</h3><p>We learn how your team works, where things get stuck, and what you want to improve.</p></li>
            <li><span className="process-step-num">02</span><span className="process-icon process-icon-plan"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="6" width="20" height="20" rx="3"/><path d="M11 12h10M11 17h10M11 22h5"/><path d="m21 21 2 2 4-5"/></svg></span><h3>We plan</h3><p>We recommend a practical combination of services that fits your needs and your setup.</p></li>
            <li><span className="process-step-num">03</span><span className="process-icon process-icon-grow"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 24V14m7 10V9m7 15v-7m7 7V5"/><path d="m5 10 7-5 7 4 9-6"/></svg></span><h3>We stay</h3><p>We help put it in place, then stay available as your business and technology evolve.</p></li>
          </ol>
          <a className="process-link" href="#contact">Start with a conversation <ArrowIcon /></a>
        </div>
      </section>

      <section className="approach section-pad" id="about">
        <div className="container approach-wrap">
          <div className="approach-heading"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The Dialhub difference</div><h2>Good people.<br /><em>Smart solutions.</em></h2><p>Technology should make work feel easier. We listen first, find the right fit, and stay by your side as you grow.</p><div className="values"><span>Commitment</span><i /><span>Honesty</span><i /><span>Reliability</span></div></div>
          <div className="approach-list">{offerings.map((item) => <article className="approach-item" key={item.number}><span className="approach-num">{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><span className="approach-arrow">↗</span></article>)}</div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="container contact-wrap">
          <div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" /> Start a conversation</div><h2>Let&apos;s make<br />technology <em>work for you.</em></h2><p>Tell us where you want to go. We&apos;ll help you find the right way to get there.</p><a className="button button-primary" href="mailto:prabhakarshahi@live.com">Get in touch <ArrowIcon /></a></div>
          <div className="contact-card"><div className="contact-person"><div className="person-avatar">PS</div><div><b>Prabhakar Shahi</b><span>IT & Business Technology Consultant</span></div></div><a className="contact-row" href="tel:+919910080091"><span className="contact-icon">↗</span><span><small>CALL US</small>+91 99100 80091</span><ArrowIcon /></a><a className="contact-row" href="https://wa.me/919910080091" target="_blank" rel="noreferrer" aria-label="Chat with Dialhub Technologies on WhatsApp"><span className="contact-icon whatsapp-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 11.8a8.2 8.2 0 0 1-12.2 7.1L4 20l1.2-3.8a8.2 8.2 0 1 1 15.1-4.4Z"/><path d="M9 8.6c.2-.4.4-.5.7-.5h.5c.2 0 .3.1.4.4l.6 1.4c.1.2.1.4-.1.6l-.5.5c-.2.2-.2.4-.1.6.5.9 1.2 1.5 2 2 .2.1.4.1.6-.1l.5-.5c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.2.4.4v.5c0 .3-.1.5-.5.7-.4.3-.9.4-1.4.3-1.3-.3-2.6-1-3.8-2.2-1.2-1.2-1.9-2.5-2.2-3.8-.1-.5 0-1 .3-1.4Z"/></svg></span><span><small>WHATSAPP</small>Message us on WhatsApp</span><ArrowIcon /></a><a className="contact-row" href="mailto:prabhakarshahi@live.com"><span className="contact-icon">@</span><span><small>EMAIL US</small>prabhakarshahi@live.com</span><ArrowIcon /></a><a className="contact-row" href="https://dialhub.in"><span className="contact-icon">◎</span><span><small>FIND US ONLINE</small>dialhub.in</span><ArrowIcon /></a></div>
        </div>
      </section>

      <footer className="site-footer"><div className="container footer-wrap"><BrandMark /><span className="copyright">© {new Date().getFullYear()} Dialhub Technologies</span></div></footer>
    </main>
  );
}

