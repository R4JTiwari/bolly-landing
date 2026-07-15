<?php
/**
 * Hero section template used by [bolly_hero] shortcode.
 * Also embedded by the Elementor widget.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
?>

<header class="bolly-navbar" id="bolly-navbar">
  <div class="nav-container">
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="nav-logo" id="nav-logo" aria-label="Bolly Home">bolly</a>

    <nav class="nav-links" id="nav-links" aria-label="Main navigation">
      <div class="nav-pill">
        <a href="#" class="nav-item active" id="nav-shop">Shop <span class="nav-plus">+</span></a>
        <a href="#" class="nav-item" id="nav-about">About</a>
        <a href="#" class="nav-item" id="nav-blog">Blog</a>
        <a href="#" class="nav-item" id="nav-contact">Contact</a>
      </div>
    </nav>

    <div class="nav-cart" id="nav-cart">
      <span class="cart-label">Cart</span>
      <button class="cart-btn" id="cart-btn" aria-label="Shopping cart">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
      </button>
    </div>

    <button class="hamburger" id="bolly-hamburger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="bolly-mobile-menu" id="bolly-mobile-menu" aria-hidden="true">
    <a href="#" class="mobile-nav-item">Shop</a>
    <a href="#" class="mobile-nav-item">About</a>
    <a href="#" class="mobile-nav-item">Blog</a>
    <a href="#" class="mobile-nav-item">Contact</a>
  </div>
</header>

<main class="bolly-hero" id="bolly-hero">
  <div class="hero-bg" aria-hidden="true">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>
  </div>

  <div class="hero-left" id="hero-left">
    <div class="tag-row">
      <span class="tag-text">FROM ROOT</span>
      <span class="tag-badge">TO SHINE</span>
    </div>
    <h1 class="hero-headline" id="hero-headline">
      <span class="headline-line">KNOCK</span>
      <span class="headline-line">OUT</span>
      <span class="headline-line">FLAKES</span>
    </h1>
  </div>

  <div class="hero-center" id="hero-center">
    <div class="bottle-wrapper" id="bottle-wrapper">
      <canvas id="bottle-canvas" aria-label="Interactive 3D Bolly shampoo bottle – drag to rotate"></canvas>
      <div class="drag-hint" id="drag-hint">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>
        </svg>
        Drag to rotate
      </div>
    </div>
  </div>

  <div class="hero-right" id="hero-right">
    <p class="hero-desc">
      Journey in to the <br/>
      <em>wonderful</em> world of<br/>
      shampoo
    </p>
    <a href="#" class="explore-btn" id="explore-btn">
      <span>EXPLORE MORE</span>
      <span class="explore-arrow" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"/>
          <polyline points="12 5 19 12 12 19"/>
        </svg>
      </span>
    </a>
  </div>
</main>

<section class="bolly-features" id="bolly-features">
  <div class="features-container">
    <div class="feature-card"><div class="feature-icon">🌿</div><h3 class="feature-title">Natural Ingredients</h3><p class="feature-desc">Crafted with botanical extracts that nourish from root to tip.</p></div>
    <div class="feature-card"><div class="feature-icon">✨</div><h3 class="feature-title">Anti-Dandruff</h3><p class="feature-desc">Clinically proven formula eliminates flakes and balances your scalp.</p></div>
    <div class="feature-card"><div class="feature-icon">💜</div><h3 class="feature-title">Clarifying Cleanse</h3><p class="feature-desc">Removes build-up while preserving your hair's natural moisture.</p></div>
    <div class="feature-card"><div class="feature-icon">🔬</div><h3 class="feature-title">Dermatologist Tested</h3><p class="feature-desc">Safe for all hair types. Developed with leading dermatologists.</p></div>
  </div>
</section>
