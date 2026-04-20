const fs = require('fs');
const path = require('path');

const newHeader = `
    <!-- Loader -->
    <div id="loader"><div class="spinner"></div></div>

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

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace Header block entirely from <body> to whatever starts the main content
    // This removes loader, double top-bars, and double navbars
    content = content.replace(/(<body[\s\S]*?>)[\s\S]*?(<header|<section|<div id="homeSlider")/i, `$1${newHeader}$2`);

    fs.writeFileSync(file, content);
    console.log(`Deep Cleaned ${file}`);
});
