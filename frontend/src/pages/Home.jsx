import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, HandHeart, HeartHandshake, Users, Lightbulb,
  CheckCircle2, Sparkles, UserPlus,
} from 'lucide-react'
import api from '../api/axios'
import LandingNavbar from '../components/LandingNavbar'
import LandingFooter from '../components/LandingFooter'
import '../landing.css'

function HeroArt() {
  return (
    <div className="l-hero-art">
      <div className="float-chip chip-1">
        <CheckCircle2 size={18} color="#16a34a" /> Volunteers making change
      </div>
      <div className="art-card">
        <svg viewBox="0 0 520 420" width="100%" role="img" aria-label="Volunteers helping the community">
          <rect x="0" y="0" width="520" height="420" rx="20" fill="#e8edff" />
          <circle cx="430" cy="80" r="42" fill="#ffd166" />
          <ellipse cx="120" cy="110" rx="52" ry="20" fill="#ffffff" opacity="0.9" />
          <ellipse cx="160" cy="98" rx="40" ry="18" fill="#ffffff" opacity="0.9" />
          <path d="M0 300 Q130 240 260 290 T520 270 V420 H0 Z" fill="#bfe3c0" />
          <path d="M0 340 Q160 290 320 335 T520 320 V420 H0 Z" fill="#8fce9b" />
          <g>
            <rect x="60" y="250" width="12" height="60" rx="4" fill="#8a5a3b" />
            <circle cx="66" cy="235" r="34" fill="#2f9e5f" />
            <rect x="440" y="240" width="12" height="55" rx="4" fill="#8a5a3b" />
            <circle cx="446" cy="226" r="30" fill="#37b06f" />
          </g>
          <g>
            <circle cx="200" cy="180" r="22" fill="#f2c49b" />
            <path d="M178 178 a22 22 0 0 1 44 0 l0 6 -44 0 z" fill="#4a3b31" />
            <rect x="176" y="204" width="48" height="80" rx="16" fill="#3157D5" />
            <rect x="168" y="212" width="12" height="56" rx="6" fill="#3157D5" />
            <rect x="220" y="212" width="12" height="56" rx="6" fill="#3157D5" />
            <rect x="186" y="284" width="16" height="60" rx="8" fill="#2b3a4a" />
            <rect x="198" y="284" width="16" height="60" rx="8" fill="#33404f" />
          </g>
          <g>
            <circle cx="300" cy="190" r="20" fill="#e8b58c" />
            <path d="M282 188 a20 20 0 0 1 36 4 l-4 6 -32 -2 z" fill="#1f2937" />
            <rect x="278" y="212" width="44" height="74" rx="15" fill="#f59e0b" />
            <rect x="270" y="220" width="11" height="52" rx="5" fill="#f59e0b" />
            <rect x="319" y="220" width="11" height="52" rx="5" fill="#f59e0b" />
            <rect x="286" y="284" width="15" height="56" rx="7" fill="#374151" />
            <rect x="299" y="284" width="15" height="56" rx="7" fill="#4b5563" />
          </g>
          <g>
            <circle cx="380" cy="205" r="19" fill="#c98d64" />
            <path d="M363 203 a19 19 0 0 1 36 2 l-2 6 -34 -2 z" fill="#0f172a" />
            <rect x="360" y="226" width="42" height="60" rx="14" fill="#0ea5e9" />
            <circle cx="405" cy="310" r="20" fill="none" stroke="#334155" strokeWidth="7" />
            <circle cx="405" cy="310" r="7" fill="#334155" />
            <rect x="352" y="238" width="46" height="10" rx="5" fill="#334155" />
          </g>
          <path d="M260 110 c-8 -12 -26 -8 -26 6 c0 12 14 20 26 30 c12 -10 26 -18 26 -30 c0 -14 -18 -18 -26 -6 z" fill="#ef4444" opacity="0.9" transform="translate(0,-10)" />
        </svg>
      </div>
      <div className="float-chip chip-2">
        <Sparkles size={18} color="#3157D5" /> Growing community
      </div>
    </div>
  )
}

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [activityCount, setActivityCount] = useState(null)

  useEffect(() => {
    api.get('/activities')
      .then((res) => setActivityCount(res.data.length))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="landing">
      <LandingNavbar />

      {/* ---------- Hero ---------- */}
      <section className="l-hero">
        <div>
          <div className="l-hero-badge">
            <HandHeart size={16} /> Community-driven volunteering
          </div>
          <h1>Make a Difference.<br /><span>Be the Change.</span></h1>
          <p>
            Discover meaningful volunteering opportunities and become part of
            a community that creates positive change.
          </p>
          <div className="l-hero-buttons">
            <Link to="/volunteer/login" className="btn btn-primary" style={{ padding: '13px 26px', fontSize: 16 }}>
              Volunteer Login <ArrowRight size={17} />
            </Link>
            <Link to="/volunteer/register" className="btn btn-outline" style={{ padding: '13px 26px', fontSize: 16 }}>
              Join as Volunteer
            </Link>
            <Link to="/admin/login" className="btn btn-outline" style={{ padding: '13px 26px', fontSize: 16, borderColor: '#3157D5', color: '#3157D5' }}>
              Admin Login
            </Link>
          </div>
        </div>
        <HeroArt />
      </section>

      {/* ---------- Feature cards ---------- */}
      <section className="l-section" style={{ paddingTop: 24 }}>
        <div className="l-grid-3">
          <div className="l-card">
            <div className="icon-wrap"><HeartHandshake size={26} /></div>
            <h3>Make an Impact</h3>
            <p>Your time directly supports local causes — creating visible, lasting change in your community.</p>
          </div>
          <div className="l-card">
            <div className="icon-wrap"><Users size={26} /></div>
            <h3>Connect with People</h3>
            <p>Meet like-minded volunteers and organizations. Build friendships while working toward shared goals.</p>
          </div>
          <div className="l-card">
            <div className="icon-wrap"><Lightbulb size={26} /></div>
            <h3>Build New Skills</h3>
            <p>Gain hands-on experience in teamwork, communication, and leadership that helps you grow.</p>
          </div>
        </div>
        {!loading && activityCount !== null && activityCount > 0 && (
          <p className="text-muted" style={{ textAlign: 'center', marginTop: 28, fontSize: 14 }}>
            {activityCount} volunteer {activityCount === 1 ? 'opportunity' : 'opportunities'} available right now
          </p>
        )}
      </section>

      <LandingFooter />
    </div>
  )
}
