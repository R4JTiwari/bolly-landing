<?php
/**
 * Elementor Widget: Bolly Hero
 *
 * Renders the full Bolly hero section (navbar + hero + features)
 * as a drag-and-drop Elementor widget.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class Bolly_Hero_Widget extends \Elementor\Widget_Base {

    public function get_name() {
        return 'bolly_hero';
    }

    public function get_title() {
        return __( 'Bolly – 3D Hero', 'bolly-hero' );
    }

    public function get_icon() {
        return 'eicon-product-pages';
    }

    public function get_categories() {
        return [ 'general' ];
    }

    public function get_keywords() {
        return [ 'bolly', 'shampoo', '3d', 'hero', 'landing' ];
    }

    /* ── Controls (Elementor panel settings) ────── */
    protected function register_controls() {
        $this->start_controls_section(
            'content_section',
            [
                'label' => __( 'Content', 'bolly-hero' ),
                'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'headline',
            [
                'label'   => __( 'Headline', 'bolly-hero' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => 'KNOCK OUT FLAKES',
            ]
        );

        $this->add_control(
            'tagline',
            [
                'label'   => __( 'Sub-description', 'bolly-hero' ),
                'type'    => \Elementor\Controls_Manager::TEXTAREA,
                'default' => 'Journey in to the wonderful world of shampoo',
            ]
        );

        $this->add_control(
            'cta_text',
            [
                'label'   => __( 'CTA Button Text', 'bolly-hero' ),
                'type'    => \Elementor\Controls_Manager::TEXT,
                'default' => 'EXPLORE MORE',
            ]
        );

        $this->add_control(
            'cta_url',
            [
                'label'   => __( 'CTA URL', 'bolly-hero' ),
                'type'    => \Elementor\Controls_Manager::URL,
                'default' => [ 'url' => '#' ],
            ]
        );

        $this->end_controls_section();
    }

    /* ── Render HTML ─────────────────────────────── */
    protected function render() {
        $settings = $this->get_settings_for_display();
        include BOLLY_HERO_DIR . 'templates/hero-template.php';
    }
}
