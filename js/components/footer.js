/**
 * SSR — Footer Component
 * Consistent brand footer with navigation, 4 core Guntur products,
 * WhatsApp channel, and transparent business disclosures.
 */

import { SITE_CONFIG } from "../config/site-config.js";

export function renderFooter() {
  const footerContainer = document.getElementById("site-footer-container");
  if (!footerContainer) return;

  const currentYear = new Date().getFullYear();

  footerContainer.innerHTML = `
    <footer class="site-footer" role="contentinfo">
      <!-- Trust Banner Ribbon -->
      <div class="footer-trust-ribbon">
        <div class="site-container ribbon-grid">
          <div class="ribbon-item">
            <svg class="ribbon-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <div>
              <strong>100% De-Stemmed Guntur Chillies</strong>
              <p>Stems removed pod-by-pod. Zero bitter stem weight cheating.</p>
            </div>
          </div>
          <div class="ribbon-item">
            <svg class="ribbon-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <div>
              <strong>Pure Solar-Cured Natural Red</strong>
              <p>Zero Sudan dyes, synthetic brighteners, or starch fillers.</p>
            </div>
          </div>
          <div class="ribbon-item">
            <svg class="ribbon-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="1" y="3" width="15" height="13"></rect>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
              <circle cx="5.5" cy="18.5" r="2.5"></circle>
              <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
            <div>
              <strong>Direct WhatsApp Dispatch</strong>
              <p>Fresh batch verified & postal rate calculated before you pay.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Footer Columns -->
      <div class="site-container footer-main">
        <div class="footer-grid">
          <!-- Col 1: Brand Info -->
          <div class="footer-col brand-col">
            <a href="index.html" class="footer-brand" aria-label="SSR Farms Home">
              <div class="brand-mark" style="display: flex; align-items: center; gap: 14px; margin-bottom: 12px;">
                <img 
                  src="assets/images/ssr_farms_emblem.png" 
                  alt="SSR Farms Emblem" 
                  width="46" 
                  height="48" 
                  style="object-fit: contain; filter: drop-shadow(0 2px 8px rgba(0,0,0,0.4));"
                />
                <div class="brand-text">
                  <span class="brand-name" style="color: #FFFFFF; font-family: var(--font-serif); font-size: 1.6rem; letter-spacing: 0.05em; font-weight: 700; line-height: 1;">${SITE_CONFIG.brandName}</span>
                  <span style="color: #D49B35; font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 600; display: block; margin-top: 3px;">${SITE_CONFIG.subTagline}</span>
                </div>
              </div>
            </a>
            <p class="brand-tagline-text" style="color: #FBBF24; font-weight: 600; font-size: 0.95rem; margin-bottom: 8px;">${SITE_CONFIG.tagline}</p>
            <p class="footer-desc">${SITE_CONFIG.description}</p>
            
            <div class="compliance-badge">
              <span class="badge-label">Guntur Agricultural Cluster</span>
              <p class="compliance-text">100% Sun-Dried in Andhra Pradesh &bull; Fresh Milling</p>
            </div>

            <!-- WhatsApp Contact Link -->
            <div hidden class="footer-social-row" aria-hidden="true">
              <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}" class="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.838 11.838 0 005.71 1.455h.005c6.554 0 11.89-5.335 11.893-11.893 0-3.18-1.238-6.168-3.486-8.414z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Col 2: Navigation Links -->
          <div class="footer-col">
            <h3 class="footer-heading">Quick Links</h3>
            <ul class="footer-links">
              <li>
                <a href="index.html">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="story.html">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                  <span>Our Story</span>
                </a>
              </li>
              <li>
                <a href="products.html">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="7" height="7"/><rect x="15" y="3" width="7" height="7"/><rect x="2" y="14" width="7" height="7"/><rect x="15" y="14" width="7" height="7"/></svg>
                  <span>All four blends</span>
                </a>
              </li>
              <li>
                <a href="cart.html">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                  <span>Cart &amp; WhatsApp Checkout</span>
                </a>
              </li>
              <li>
                <a href="contact.html">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  <span>Contact Us &amp; Support</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Col 3: The 4 Signature Products -->
          <div class="footer-col">
            <h3 class="footer-heading">${SITE_CONFIG.inauguralStoreName}</h3>
            <ul class="footer-links">
              <li><a href="product-details.html?id=guntur-goddu-karam">Goddu Karam (గుడ్డు కారం)</a></li>
              <li><a href="product-details.html?id=guntur-masala-karam">Masala Karam (మసాలా కారం)</a></li>
              <li><a href="product-details.html?id=guntur-nalla-karam">Nalla Karam (నల్ల కారం)</a></li>
              <li><a href="product-details.html?id=guntur-kobbari-karam">Kobbari Karam (కొబ్బరి కారం)</a></li>
            </ul>
          </div>

          <!-- Col 4: Contact Us -->
          <div class="footer-col">
            <h3 class="footer-heading" style="display: flex; align-items: center; gap: 8px;">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
              <span>Contact Us</span>
            </h3>
            <p class="support-intro">Reach our team in Guntur for batch inquiries, custom grinding, and parcel tracking:</p>
            <a href="tel:+${SITE_CONFIG.whatsappNumber}" class="footer-contact-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>Phone: ${SITE_CONFIG.whatsappDisplayNumber}</span>
            </a>
            <a href="mailto:${SITE_CONFIG.supportEmail}" class="footer-contact-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <path d="m3 7 9 6 9-6"/>
              </svg>
              <span>Email: ${SITE_CONFIG.supportEmail}</span>
            </a>
            <div class="footer-meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-top: 2px;">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <div><span class="meta-label">Hours:</span><span>${SITE_CONFIG.businessHours}</span></div>
            </div>
            <div class="footer-meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-top: 2px;">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <div><span class="meta-label">Hub:</span><span>Guntur District, Andhra Pradesh</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div class="site-container footer-bottom-inner">
          <p class="copyright-text">&copy; ${currentYear} ${SITE_CONFIG.parentCompany}. All rights reserved. Guntur Mirchi Store is a proprietary direct-to-consumer trademark.</p>
          <ul class="policy-links">
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms & Conditions</a></li>
            <li><a href="shipping-returns.html">Shipping & Returns</a></li>
          </ul>
        </div>
      </div>
    </footer>
  `;
}
