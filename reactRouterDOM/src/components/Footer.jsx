import React from 'react'

const Footer = () => {
  return (
    <footer>
        <div id="footer-container">
        <p>© {new Date().getFullYear()
        } MyWebsite. All rights reserved.</p>
        <ul className="footer-links">
          <li><a href="/privacy" target='_blank'>Privacy Policy</a></li>
          <li><a href="/terms">Terms of Service</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer