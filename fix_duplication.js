const fs = require('fs');
const path = require('path');

const newHeader = `
    <!-- Top Bar -->
    <div class="top-bar py-2 d-none d-lg-block bg-dark border-bottom border-secondary">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <span class="text-white small me-4"><i class="fas fa-envelope text-primary-blue me-2"></i> info@kaishanindia.com</span>
                    <span class="text-white small"><i class="fas fa-phone text-primary-blue me-2"></i> 022-46638300</span>
                </div>
                <div class="col-md-4 text-end">
                    <div class="top-socials">
                        <a href="#" class="text-white ms-3 small"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="text-white ms-3 small"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="text-white ms-3 small"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Attractive Navigation -->
    <nav class="navbar navbar-expand-lg navbar-dark sticky-top">
        <div class="container">
            <a class="navbar-brand" href="index.html">
                <img src="assets/img/logo.png" alt="Logo" height="55">
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="fas fa-bars"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav mx-auto">
                    <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="about.html">About Us</a></li>
                    <li class="nav-item dropdown mega-dropdown">
                        <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Our Offering</a>
                        <div class="dropdown-menu mega-menu p-4 animate slideIn">
                            <div class="container-fluid">
                                <div class="row g-4">
                                    <div class="col-lg-4">
                                        <div class="mega-menu-content">
                                            <h6 class="text-primary-blue fw-bold mb-3"><i class="fas fa-compressor me-2"></i> Air Compressors</h6>
                                            <ul class="list-unstyled">
                                                <li><a class="dropdown-item py-1" href="compressor.html#screw">Screw Air Compressor <span class="d-block small text-muted">Continuous duty excellence</span></a></li>
                                                <li><a class="dropdown-item py-1" href="compressor.html#centrifugal">Centrifugal Compressor <span class="d-block small text-muted">High-flow oil-free air</span></a></li>
                                                <li><a class="dropdown-item py-1" href="compressor.html#portable">Portable Compressor <span class="d-block small text-muted">Built for the field</span></a></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div class="col-lg-4">
                                        <div class="mega-menu-content border-start ps-lg-4">
                                            <h6 class="text-primary-blue fw-bold mb-3"><i class="fas fa-bolt me-2"></i> Power Generation</h6>
                                            <ul class="list-unstyled">
                                                <li><a class="dropdown-item py-1" href="power-generation.html#orc">Waste Heat ORC <span class="d-block small text-muted">Convert heat to electricity</span></a></li>
                                                <li><a class="dropdown-item py-1" href="power-generation.html#expander">Steam Screw Expanders <span class="d-block small text-muted">Waste pressure recovery</span></a></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div class="col-lg-4">
                                        <div class="mega-menu-content border-start ps-lg-4">
                                            <h6 class="text-primary-blue fw-bold mb-3"><i class="fas fa-vial me-2"></i> Air Treatment</h6>
                                            <ul class="list-unstyled">
                                                <li><a class="dropdown-item py-1" href="air-treatment.html#dryer">Air Dryers <span class="d-block small text-muted">Moisture removal solutions</span></a></li>
                                                <li><a class="dropdown-item py-1" href="air-treatment.html#filter">Line Filters <span class="d-block small text-muted">Pure industrial air</span></a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Resources</a>
                        <ul class="dropdown-menu animate slideIn">
                            <li><a class="dropdown-item" href="blog.html">Blog</a></li>
                            <li><a class="dropdown-item" href="media.html">Media</a></li>
                            <li><a class="dropdown-item" href="whitepaper.html">Whitepaper</a></li>
                        </ul>
                    </li>
                    <li class="nav-item"><a class="nav-link" href="csr.html">CSR</a></li>
                    <li class="nav-item"><a class="nav-link" href="career.html">Career</a></li>
                    <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
                </ul>
            </div>
        </div>
    </nav>
`;

const newFooter = `
    <!-- Professional Footer -->
    <footer class="footer-section pt-5">
        <div class="container border-bottom border-secondary border-opacity-10 pb-5">
            <div class="row g-4">
                <div class="col-lg-4 pe-lg-5">
                    <img src="assets/img/logo.png" alt="Logo" height="60" class="footer-logo mb-4">
                    <p class="text-secondary mb-4">Engineering the Future of Industrial Air Solutions. Kaishan is a global leader in high-efficiency integrated compressor technology, serving over 3,000 industrial clients in India.</p>
                    <div class="social-circle">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
                <div class="col-lg-2">
                    <h5 class="footer-title">Quick Links</h5>
                    <ul class="list-unstyled footer-links">
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="compressor.html">Our Products</a></li>
                        <li><a href="career.html">Career Ops</a></li>
                        <li><a href="contact.html">Get in Touch</a></li>
                        <li><a href="csr.html">Social Impact</a></li>
                    </ul>
                </div>
                <div class="col-lg-3">
                    <h5 class="footer-title">Our Solutions</h5>
                    <ul class="list-unstyled footer-links">
                        <li><a href="compressor.html">Air Compressors</a></li>
                        <li><a href="power-generation.html">Energy Recovery</a></li>
                        <li><a href="air-treatment.html">Clean Air Systems</a></li>
                        <li><a href="whitepaper.html">Technical Guides</a></li>
                    </ul>
                </div>
                <div class="col-lg-3">
                    <h5 class="footer-title">Contact Info</h5>
                    <div class="contact-widget d-flex mb-3">
                        <i class="fas fa-map-marker-alt"></i>
                        <p class="text-secondary small mb-0">Mumbai, Maharashtra,<br>India</p>
                    </div>
                    <div class="contact-widget d-flex mb-3">
                        <i class="fas fa-phone-alt"></i>
                        <p class="text-secondary small mb-0">022-46638300</p>
                    </div>
                    <div class="contact-widget d-flex mb-4">
                        <i class="fas fa-envelope"></i>
                        <p class="text-secondary small mb-0">info@kaishanindia.com</p>
                    </div>
                    <h6 class="text-white mb-3">Newsletter</h6>
                    <form class="newsletter-form d-flex">
                        <input type="email" class="form-control" placeholder="Email">
                        <button class="btn btn-primary-blue"><i class="fas fa-paper-plane"></i></button>
                    </form>
                </div>
            </div>
        </div>
        <div class="footer-bottom py-4 text-center text-white">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-md-6 text-md-start">
                        <p class="mb-0 text-secondary small">&copy; 2026 Kaishan India. All Rights Reserved.</p>
                    </div>
                    <div class="col-md-6 text-md-end">
                        <ul class="list-inline mb-0 small">
                            <li class="list-inline-item"><a href="#" class="text-secondary text-decoration-none">Privacy Policy</a></li>
                            <li class="list-inline-item ms-3"><a href="#" class="text-secondary text-decoration-none">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </footer>
`;

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // 1. Remove all existing headers
    // Matches from first <!-- Top Bar --> or <div class="top-bar"> or <nav> after <body>
    // until it hits something else like <header class="page-header"> or <div id="homeSlider"> or <section>
    content = content.replace(/(<body>[\s\S]*?<div id="loader">[\s\S]*?<\/div>)([\s\S]*?)(<header|<section|<div id="homeSlider")/i, `$1${newHeader}$3`);

    // 2. Remove all existing footers
    // Matches from first <!-- Professional Footer --> or <footer until </body>
    content = content.replace(/(<!-- Professional Footer -->[\s\S]*?<\/footer>|<footer[\s\S]*?<\/footer>)([\s\S]*?)(<script|<\/body>)/i, `${newFooter}$2$3`);
    
    // Second pass to clean up any leftover duplicated footers if they exist
    // This looks for any footer tag and keeps only the last one (which we just inserted)
    // Actually, it's safer to just look for duplicates.
    const footerCount = (content.match(/<footer/g) || []).length;
    if (footerCount > 1) {
        content = content.replace(/<footer[\s\S]*?<\/footer>[\s\S]*?(<footer)/i, '$1');
    }

    fs.writeFileSync(file, content);
    console.log(`Cleaned and Updated ${file}`);
});
