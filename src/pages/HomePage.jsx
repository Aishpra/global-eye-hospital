// src/pages/HomePage.jsx
import { useState } from 'react'
import { BRANCHES, SERVICES } from '../data/branches'
import AppointmentModal from '../components/AppointmentModal'
import s from './HomePage.module.css'

const REVIEWS = [
  { name: 'Dipendra Rai', branch: 'Kathmandu', text: 'Dr. Ben is a great surgeon. The way he speaks with patients is very professional. I highly recommend this hospital.', rating: 5 },
  { name: 'Avinash', branch: 'Itahari', text: 'Great job with my ptosis surgery. The doctor explained the risks and success rate thoroughly. No rush at all. Excellent team.', rating: 5 },
  { name: 'Lita Limbu', branch: 'Itahari', text: 'Eastern Nepal\'s 1st digital hospital! Very loyal working team, serves sincerely. No need to travel to Kathmandu anymore.', rating: 5 },
  { name: 'Santosh Khatiwada', branch: 'Kathmandu', text: 'Best professional and certified eyelid plastic surgery center in Nepal. Dr Ben Limbu is truly the best.', rating: 5 },
  { name: 'Darshan', branch: 'Lalitpur', text: 'Global eye centre was established to provide world class eye care services at affordable prices. Very impressed.', rating: 5 },
  { name: 'WRO', branch: 'Kathmandu', text: 'The clinic is very hygienic and cozy with all facilities. The doctors and staff are professional and polite.', rating: 5 },
]

export default function HomePage() {
  const [activeBranch, setActiveBranch] = useState(null)
  const [showAppt, setShowAppt] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)

  const branchList = Object.values(BRANCHES)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileNav(false)
  }

  return (
    <div className={s.page}>
      {/* ── Floating Buttons ── */}
      <div className={s.floatActions}>
        <a href="https://wa.me/9779843393583?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noreferrer" className={`${s.floatBtn} ${s.floatWa}`} title="WhatsApp">💬</a>
        <a href="tel:+9779843393583" className={`${s.floatBtn} ${s.floatCall}`} title="Call">📞</a>
        <a href="mailto:info@globaleyehospital.org" className={`${s.floatBtn} ${s.floatMail}`} title="Email">✉️</a>
      </div>

      {/* ── Top Bar ── */}
      <div className={s.topbar}>
        <div className={s.topbarInner}>
          <div className={s.branchPills}>
            {branchList.map(b => (
              <button
                key={b.id}
                className={`${s.pill} ${activeBranch === b.id ? s.pillActive : ''}`}
                style={activeBranch === b.id ? { borderColor: b.color, color: b.color, background: b.colorLight } : {}}
                onClick={() => { setActiveBranch(b.id); scrollTo('branches') }}
              >
                {b.emoji} {b.name} · {b.mobile.replace('+977-', '')}
              </button>
            ))}
          </div>
          <div className={s.topbarRight}>
            <a href="mailto:info@globaleyehospital.org">✉️ info@globaleyehospital.org</a>
            <a href="/admin/login">🔐 Staff Login</a>
          </div>
        </div>
      </div>

      {/* ── Header ── */}
      <header className={s.header}>
        <div className={s.headerInner}>
          <a href="/" className={s.logo}>
            <div className={s.logoIcon}>👁️</div>
            <div className={s.logoText}>
              <span className={s.logoTitle}>Global Eye Hospital</span>
              <span className={s.logoSub}>Eye Plasty & Surgical Center</span>
            </div>
          </a>
          <nav className={s.nav}>
            <button className={s.navLink} onClick={() => scrollTo('home')}>Home</button>
            <button className={s.navLink} onClick={() => scrollTo('services')}>Services</button>
            <button className={s.navLink} onClick={() => scrollTo('branches')}>Branches</button>
            <button className={s.navLink} onClick={() => scrollTo('about')}>About</button>
            <button className={s.navLink} onClick={() => scrollTo('contact')}>Contact</button>
          </nav>
          <button className={s.btnBook} onClick={() => setShowAppt(true)}>📅 Book Appointment</button>
          <button className={s.menuToggle} onClick={() => setMobileNav(!mobileNav)}>☰</button>
        </div>
        {mobileNav && (
          <div className={s.mobileNav}>
            {['home','services','branches','about','contact'].map(id => (
              <button key={id} onClick={() => scrollTo(id)} className={s.mobileNavLink}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
            <button onClick={() => { setShowAppt(true); setMobileNav(false) }} className={s.mobileNavLink}>📅 Book Appointment</button>
            <a href="/admin/login" className={s.mobileNavLink}>🔐 Staff Login</a>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section className={s.hero} id="home">
        <div className={s.heroPattern} />
        <div className={s.heroGrid} />
        <div className={s.heroInner}>
          <div className={s.heroContent}>
            <div className={s.heroBadge}><span className={s.badgeDot} />🏆 Nepal's Premier Eye Care Center</div>
            <h1 className={s.heroTitle}>Expert Eye Care<br/>Across <em>3 Locations</em><br/>in Nepal</h1>
            <p className={s.heroDesc}>World-class ophthalmology, cataract surgery, oculoplasty & aesthetic procedures. Trusted by thousands across Kathmandu, Itahari, and Lalitpur since 2069 B.S.</p>
            <div className={s.heroActions}>
              <button className={s.btnPrimary} onClick={() => setShowAppt(true)}>📅 Book Appointment</button>
              <a href="https://wa.me/9779843393583" target="_blank" rel="noreferrer" className={s.btnOutline}>💬 WhatsApp Us</a>
            </div>
            <div className={s.heroStats}>
              {[['10+','Years of Excellence'],['98%','Surgery Success'],['3','Branch Locations'],['50k+','Patients Served']].map(([num, label]) => (
                <div key={label} className={s.heroStat}><span className={s.statNum}>{num}</span><span className={s.statLabel}>{label}</span></div>
              ))}
            </div>
          </div>

          {/* Inline booking card */}
          <div className={s.heroCard}>
            <h3>📅 Quick Appointment</h3>
            <p>Fill below or contact us directly</p>
            <button className={s.btnPrimary} style={{width:'100%',marginTop:16}} onClick={() => setShowAppt(true)}>
              Open Appointment Form
            </button>
            <div className={s.quickMethods}>
              <a href="https://wa.me/9779843393583?text=I%20want%20to%20book%20an%20appointment" target="_blank" rel="noreferrer" className={`${s.methodBtn} ${s.methodWa}`}>💬 WhatsApp</a>
              <a href="tel:+9779843393583" className={`${s.methodBtn} ${s.methodCall}`}>📞 Call Now</a>
              <a href="mailto:info@globaleyehospital.org?subject=Appointment" className={`${s.methodBtn} ${s.methodEmail}`}>✉️ Email</a>
            </div>
            <div className={s.branchHours}>
              {branchList.map(b => (
                <div key={b.id} className={s.branchHourItem}>
                  <span>{b.emoji} <strong>{b.name}</strong></span>
                  <span className={s.hourText}>{b.hours.weekday}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className={s.servicesSection} id="services">
        <div className={s.sectionInner}>
          <div className={`${s.sectionHeader} ${s.center}`}>
            <span className={s.sectionLabel}>Our Specialties</span>
            <h2 className={s.sectionTitle}>Comprehensive Eye Care Services</h2>
            <p className={s.sectionSub}>From routine checkups to advanced surgical procedures — complete ophthalmological care under one roof.</p>
          </div>
          <div className={s.servicesGrid}>
            {SERVICES.map(sv => (
              <div key={sv.id} className={s.serviceCard}>
                <div className={s.serviceIcon}>{sv.icon}</div>
                <h4>{sv.name}</h4>
                <span className={s.serviceDuration}>⏱ {sv.duration} min</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Branches ── */}
      <section className={s.branchesSection} id="branches">
        <div className={s.sectionInner}>
          <div className={`${s.sectionHeader} ${s.center}`}>
            <span className={s.sectionLabel}>3 Convenient Locations</span>
            <h2 className={s.sectionTitle}>Find Your Nearest Branch</h2>
            <p className={s.sectionSub}>Walk in or book an appointment at any of our branches across Nepal.</p>
          </div>
          <div className={s.branchesGrid}>
            {branchList.map(b => (
              <div key={b.id} className={`${s.branchCard} ${activeBranch === b.id ? s.branchCardActive : ''}`} style={activeBranch === b.id ? { borderColor: b.color } : {}}>
                <div className={s.branchCardHeader} style={{ background: b.colorBg }}>
                  <h3>{b.emoji} {b.name}</h3>
                  <p>{b.subtitle}</p>
                </div>
                <div className={s.branchCardBody}>
                  <div className={s.branchInfo}>
                    <div className={s.bi}><span>📍</span><div><strong>Address</strong><span>{b.address}</span></div></div>
                    <div className={s.bi}><span>📞</span><div><strong>Phone</strong><span>{b.phone} · {b.mobile}</span></div></div>
                    <div className={s.bi}><span>🕐</span><div><strong>Hours</strong><span>{b.hours.weekday}<br/>{b.hours.saturday}</span></div></div>
                    <div className={s.bi}><span>✉️</span><div><strong>Email</strong><span>{b.email}</span></div></div>
                  </div>
                  <div className={s.branchActions}>
                    <a href={`https://wa.me/${b.waNumber}?text=Appointment%20-%20${b.name}%20branch`} target="_blank" rel="noreferrer" className={`${s.ba} ${s.baWa}`}>💬 WhatsApp</a>
                    <a href={`tel:${b.mobile}`} className={`${s.ba} ${s.baCall}`}>📞 Call</a>
                    <a href={`mailto:${b.email}`} className={`${s.ba} ${s.baMail}`}>✉️ Email</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Why Us ── */}
      <section className={s.aboutSection} id="about">
        <div className={s.sectionInner}>
          <div className={s.whyGrid}>
            <div className={s.whyVisual}>
              <div className={s.statBig}>10+</div>
              <div className={s.statBigLabel}>Years of Excellence in Eye Care</div>
              <div className={s.statsRow}>
                {[['98%','Surgery Success'],['94%','Satisfaction'],['50k+','Patients'],['3','Branches']].map(([n,l]) => (
                  <div key={l} className={s.statMini}><div className={s.statMiniNum}>{n}</div><div className={s.statMiniLabel}>{l}</div></div>
                ))}
              </div>
            </div>
            <div className={s.whyContent}>
              <span className={s.sectionLabel}>Why Choose Us</span>
              <h2 className={s.sectionTitle}>Nepal's Finest Eye Care Since 2069 B.S.</h2>
              <p className={s.aboutDesc}>Founded by <strong>Dr. Ben Limbu MD</strong>, we are Nepal's first dedicated eyelid and oculoplastic surgical center. What began humbly in Battisputali has grown into a multi-branch institution trusted by 50,000+ patients.</p>
              <div className={s.whyList}>
                {[
                  ['🏆','Nepal\'s #1 Oculoplasty Center','The only dedicated eyelid plastic surgical center in the entire country.'],
                  ['🔬','State-of-the-Art Technology','First digital eye hospital of Eastern Nepal with the latest diagnostic equipment.'],
                  ['👨‍⚕️','Expert Medical Team','Tilganga-trained specialists led by Dr. Ben Limbu, MD.'],
                  ['💚','Community Outreach','Serving underserved communities through free eye camps and outreach programs.'],
                ].map(([icon, title, desc]) => (
                  <div key={title} className={s.whyItem}>
                    <div className={s.whyIcon}>{icon}</div>
                    <div><h4>{title}</h4><p>{desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={s.testimonialSection}>
        <div className={s.sectionInner}>
          <div className={`${s.sectionHeader} ${s.center}`}>
            <span className={s.sectionLabelLight}>Patient Stories</span>
            <h2 className={s.sectionTitleLight}>What Our Patients Say</h2>
          </div>
          <div className={s.reviewsGrid}>
            {REVIEWS.map((r, i) => (
              <div key={i} className={s.reviewCard}>
                <div className={s.stars}>{'★'.repeat(r.rating)}</div>
                <p>"{r.text}"</p>
                <div className={s.reviewer}>
                  <div className={s.revAvatar}>{r.name[0]}</div>
                  <div><div className={s.revName}>{r.name}</div><div className={s.revBranch}>📍 {r.branch} Branch</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className={s.contactSection} id="contact">
        <div className={s.sectionInner}>
          <div className={s.sectionHeader}>
            <span className={s.sectionLabel}>Get In Touch</span>
            <h2 className={s.sectionTitle}>Book an Appointment</h2>
            <p className={s.sectionSub}>Reach us through any channel — WhatsApp, phone, or our booking form.</p>
          </div>
          <div className={s.contactGrid}>
            <div className={s.contactCard}>
              <h3>Send an Enquiry</h3>
              <p>We'll respond within 2 business hours</p>
              <ContactForm onBooked={() => setShowAppt(true)} />
            </div>
            <div className={s.contactAlt}>
              <p className={s.contactAltTitle}>Or reach us instantly:</p>
              {[
                { href: 'https://wa.me/9779843393583', icon: '💬', cls: s.altWa, title: 'WhatsApp (Fastest)', sub: 'Chat directly · Usually responds in minutes' },
                { href: 'tel:+9779843393583', icon: '📞', cls: s.altCall, title: 'Call Us Directly', sub: '+977 9843393583 · Sun–Fri 11am–7pm' },
                { href: 'mailto:info@globaleyehospital.org', icon: '✉️', cls: s.altMail, title: 'Email Us', sub: 'info@globaleyehospital.org · Reply within 2 hrs' },
              ].map(a => (
                <a key={a.title} href={a.href} target={a.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={s.altCard}>
                  <div className={`${s.altIcon} ${a.cls}`}>{a.icon}</div>
                  <div><h4>{a.title}</h4><p>{a.sub}</p></div>
                </a>
              ))}
              <button className={s.btnPrimary} style={{width:'100%',padding:'14px'}} onClick={() => setShowAppt(true)}>
                📅 Open Full Booking Form
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className={s.footer}>
        <div className={s.footerMain}>
          <div className={s.footerGrid}>
            <div className={s.footerBrand}>
              <div className={s.logo}><div className={s.logoIconFooter}>👁️</div><div className={s.logoText}><span className={s.logoTitleFooter}>Global Eye Hospital</span><span className={s.logoSubFooter}>Eye Plasty & Surgical Center</span></div></div>
              <p>Nepal's premier eye care institution. Trusted by 50,000+ patients across Kathmandu, Itahari, and Lalitpur.</p>
              <div className={s.footerSocial}>
                {['📘','📸','💬','▶️'].map((ic,i) => <a key={i} href="#" className={s.socialBtn}>{ic}</a>)}
              </div>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                {[['Home','#home'],['Services','#services'],['Branches','#branches'],['About','#about'],['Contact','#contact']].map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Specialties</h4>
              <ul>
                {['Cataract Surgery','Oculoplasty','LASIK','Retinal Services','Paediatric Eye Care','Community Outreach'].map(s2 => (
                  <li key={s2}><a href="#">{s2}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Our Branches</h4>
              <div className={s.footerBranches}>
                {branchList.map(b => (
                  <div key={b.id} className={s.footerBranch}>
                    <span>{b.emoji} <strong>{b.name}</strong></span>
                    <a href={`tel:${b.mobile}`}>{b.mobile}</a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={s.footerBottom}>
          <div className={s.footerBottomInner}>
            <span>© 2025 Global Eye Hospital & Eye Plasty Center. All Rights Reserved.</span>
            <a href="/admin/login" style={{color:'rgba(255,255,255,0.3)',fontSize:12}}>Staff Login</a>
          </div>
        </div>
      </footer>

      {/* Appointment Modal */}
      {showAppt && <AppointmentModal onClose={() => setShowAppt(false)} />}
    </div>
  )
}

// ── Simple contact form component ──
function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', branch: 'kathmandu', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent('Enquiry from Website')
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nBranch: ${form.branch}\n\n${form.message}`)
    window.location.href = `mailto:info@globaleyehospital.org?subject=${subject}&body=${body}`
    setSent(true)
  }

  if (sent) return <div style={{textAlign:'center',padding:'32px 0',color:'#16a34a',fontSize:16}}>✅ Email client opened! We'll reply within 2 hours.</div>

  return (
    <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:14,marginTop:20}}>
      <input required placeholder="Full Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={inputStyle} />
      <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} style={inputStyle} />
      <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={inputStyle} />
      <select value={form.branch} onChange={e=>setForm({...form,branch:e.target.value})} style={inputStyle}>
        <option value="kathmandu">Kathmandu Branch</option>
        <option value="itahari">Itahari Branch</option>
        <option value="lalitpur">Lalitpur Branch</option>
      </select>
      <textarea rows={3} placeholder="Your message or symptoms..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})} style={inputStyle} />
      <button type="submit" style={{padding:'13px',borderRadius:30,background:'linear-gradient(135deg,#1a56db,#0e7490)',color:'white',border:'none',fontSize:15,fontWeight:600,cursor:'pointer'}}>
        ✉️ Send Message
      </button>
    </form>
  )
}

const inputStyle = { padding:'12px 16px', borderRadius:10, border:'1.5px solid #e2e8f0', background:'#f8fafc', width:'100%', outline:'none' }
