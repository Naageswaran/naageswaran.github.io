/* SHARED WEBSITE CONTENT
   Edit this file to update the header, navigation, news/sidebar and footer
   on every page. The HTML between backticks works like ordinary HTML.
   Keep the surrounding backticks and JavaScript punctuation intact. */

// ===== HEADER =====
const sharedHeader = String.raw`
<header class="hero">
   <div class="wrap hero-grid">
    <div>
     <div class="eyebrow">
      Academic homepage · Mathematics
     </div>
     <h1>
      Naageswaran Manikandan
     </h1>
     <p>
      Postdoctoral Researcher in Mathematics
     </p>
     <p>
      Max Planck Institute for Mathematics, Bonn
     </p>
    </div>
    <button aria-label="Change displayed homology theory" class="symbol-button" id="homology-button" type="button">
     <span class="symbol" id="homology-symbol">
      \(\operatorname{Kh}^{i,j}(K)\)
     </span>
     <span class="symbol-note">
      Click to explore homology theories ↻
     </span>
    </button>
   </div>
  </header>
`;

// ===== NAVIGATION =====
const sharedNav = String.raw`
<nav aria-label="Main navigation" class="nav">
   <div class="wrap nav-inner">
    <a href="index.html">
     About
    </a>
    <a href="publications.html">
     Publications
    </a>
    <a href="education.html">
     Education
    </a>
    <a href="teaching.html">
     Teaching &amp; Supervision
    </a>
    <a href="activities.html">
     Talks &amp; Conferences
    </a>
    <a href="contact.html">
     Contact
    </a>
    <button aria-label="Toggle dark mode" class="theme-toggle" id="theme-toggle" type="button">
     ☾ Theme
    </button>
   </div>
  </nav>
`;

// ===== SIDEBAR: NEWS, THOUGHTS AND QUICK LINKS =====
const sharedAside = String.raw`
<aside aria-label="News and extras" class="sidebar">
    <div class="side-card">
     <h2>
      News &amp; updates
     </h2>
     <div class="side-content">
      <div class="news">
       <time>December 2026</time>
       <strong>New preprint</strong>
       <p><a href="https://arxiv.org/abs/2612.00361">HOMFLY-PT homology, positivity and applications via spectral sequence</a> (with Maciej Borodzik).</p>
      </div>
      <div class="news">
       <time>
        October 2026
       </time>
       <strong>
        New preprint
       </strong>
       <p>
        <a href="https://arxiv.org/abs/2610.08583">
         Reduced even and odd Khovanov homology of positive and 0-adequate links
        </a>
        .
       </p>
      </div>
      <div class="news">
       <time>
        WiSe 2026/27
       </time>
       <strong>
        Research seminar
       </strong>
       <p>
        Co-organising a seminar on bordered knot Floer homology at MPIM.
       </p>
      </div>
      <div class="news">
       <time>
        May 2026
       </time>
       <strong>
        Journal publication
       </strong>
       <p>
        <a href="https://doi.org/10.1142/S0129167X26500485">
         A vanishing theorem in Siefring’s intersection theory
        </a>
        .
       </p>
      </div>
     </div>
    </div>
    <div class="side-card">
     <h2>
      Mathematical interlude
     </h2>
     <div class="side-content">
      <p aria-live="polite" id="thought">
       A knot is just a circle with a complicated résumé.
      </p>
      <button class="small-button" id="next-thought" type="button">
       Another thought ↻
      </button>
     </div>
    </div>
    <div class="side-card">
     <h2>
      Quick links
     </h2>
     <div class="side-content">
      <p>
       <a href="publications.html">
        Publications ↗
       </a>
       <br/>
       <a href="activities.html">
        Talks &amp; conferences ↗
       </a>
       <br/>
       <a href="contact.html">
        Contact ↗
       </a>
      </p>
     </div>
    </div>
   </aside>
`;

// ===== FOOTER =====
const sharedFooter = String.raw`
<footer>
   <div class="wrap">
    ©
    <span id="year">
    </span>
    Naageswaran Manikandan · Mathematics
   </div>
  </footer>
`;

// Insert the shared HTML into each page. No web server is required.
const sharedSections = {
    header: sharedHeader,
    nav: sharedNav,
    aside: sharedAside,
    footer: sharedFooter
};

for (const [name, html] of Object.entries(sharedSections)) {
    const placeholder = document.querySelector(`[data-shared="${name}"]`);
    if (placeholder) placeholder.outerHTML = html;
}

// Highlight the current page automatically.
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.setAttribute('aria-current', 'page');
    }
});
