<?php
/**
 * Plugin Name:       Bolly Landing Page – 3D Hero
 * Plugin URI:        https://github.com/yourrepo/bolly-landing
 * Description:       Adds the Bolly shampoo interactive 3D hero section as an Elementor widget and shortcode [bolly_hero].
 * Version:           1.0.0
 * Author:            Your Name
 * License:           GPL-2.0+
 * Text Domain:       bolly-hero
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'BOLLY_HERO_VERSION', '1.0.0' );
define( 'BOLLY_HERO_DIR',     plugin_dir_path( __FILE__ ) );
define( 'BOLLY_HERO_URL',     plugin_dir_url( __FILE__ ) );

/* ── Enqueue front-end assets ─────────────────── */
add_action( 'wp_enqueue_scripts', function () {
    // Three.js from CDN
    wp_enqueue_script(
        'three-js',
        'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        [],
        'r128',
        true
    );

    // Plugin stylesheet
    wp_enqueue_style(
        'bolly-hero-style',
        BOLLY_HERO_URL . 'assets/style.css',
        [],
        BOLLY_HERO_VERSION
    );

    // Plugin script (depends on three-js)
    wp_enqueue_script(
        'bolly-hero-script',
        BOLLY_HERO_URL . 'assets/main.js',
        [ 'three-js' ],
        BOLLY_HERO_VERSION,
        true
    );
} );

/* ── Shortcode: [bolly_hero] ──────────────────── */
add_shortcode( 'bolly_hero', function ( $atts ) {
    ob_start();
    include BOLLY_HERO_DIR . 'templates/hero-template.php';
    return ob_get_clean();
} );

/* ── Register Elementor Widget ────────────────── */
add_action( 'elementor/widgets/widgets_registered', function () {
    require_once BOLLY_HERO_DIR . 'elementor/widget-bolly-hero.php';
    \Elementor\Plugin::instance()->widgets_manager->register_widget_type(
        new \Bolly_Hero_Widget()
    );
} );
