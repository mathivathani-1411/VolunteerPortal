import { Link } from 'react-router-dom'
import { HandHeart, Mail, MapPin, Phone } from 'lucide-react'

export default function LandingFooter() {
  return (
    <footer className="l-footer" id="contact">
      <div className="l-footer-inner">
        <div>
          <div className="l-logo" style={{ marginBottom: 14 }}>
            <HandHeart size={24} strokeWidth={2.2} />
            VolunteerHub
          </div>
          <p>
            Connecting volunteers with meaningful community opportunities.
            Browse activities, register in seconds, and make a real impact.
          </p>
          <p style={{ marginTop: 14 }}>
            <MapPin size={15} style={{ verticalAlign: -2, marginRight: 6 }} />
            123 Community Ave, Your City
            <br />
            <Mail size={15} style={{ verticalAlign: -2, marginRight: 6 }} />
            hello@volunteerhub.org
            <br />
            <Phone size={15} style={{ verticalAlign: -2, marginRight: 6 }} />
            +1 (555) 123-4567
          </p>
        </div>
        <div>
          <h4>About Us</h4>
          <p>
            VolunteerHub is a platform that brings volunteers and community
            organizations together. We believe everyone has something to give.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/volunteer/login">Volunteer Login</Link>
            <Link to="/volunteer/register">Register</Link>
            <Link to="/admin/login">Admin Login</Link>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <div className="footer-links">
            <a href="mailto:hello@volunteerhub.org">Email Us</a>
            <a href="tel:+15551234567">Call Us</a>
          </div>
        </div>
      </div>
      <div className="l-footer-bottom">
        © {new Date().getFullYear()} VolunteerHub. All rights reserved.
      </div>
    </footer>
  )
}
