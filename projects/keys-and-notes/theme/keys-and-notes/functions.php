<?php
/**
 * Keys & Notes theme setup.
 *
 * @package KeysAndNotes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Theme supports and menu locations.
 */
function kn_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'custom-logo' );

	register_nav_menus(
		array(
			'primary' => __( 'Primary menu', 'keys-and-notes' ),
		)
	);
}
add_action( 'after_setup_theme', 'kn_setup' );

/**
 * Styles and scripts.
 */
function kn_assets() {
	$version = wp_get_theme()->get( 'Version' );
	wp_enqueue_style( 'kn-fonts', 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Playfair+Display:wght@600&display=swap', array(), null );
	wp_enqueue_style( 'kn-style', get_stylesheet_uri(), array(), $version );
	wp_enqueue_script( 'kn-main', get_template_directory_uri() . '/assets/main.js', array(), $version, true );
}
add_action( 'wp_enqueue_scripts', 'kn_assets' );

/**
 * Customizer: lets the studio owner edit the hero text and booking link without code.
 *
 * @param WP_Customize_Manager $wp_customize Customizer object.
 */
function kn_customize( $wp_customize ) {
	$wp_customize->add_section(
		'kn_home',
		array(
			'title'    => __( 'Home page', 'keys-and-notes' ),
			'priority' => 30,
		)
	);

	$fields = array(
		'kn_hero_title' => array( __( 'Hero heading', 'keys-and-notes' ), 'Piano lessons that fit your life.', 'sanitize_text_field' ),
		'kn_hero_text'  => array( __( 'Hero text', 'keys-and-notes' ), 'Friendly one-to-one lessons for children and adults, in the studio or online. First lesson free.', 'sanitize_textarea_field' ),
		'kn_book_url'   => array( __( 'Booking link', 'keys-and-notes' ), '#book', 'esc_url_raw' ),
	);

	foreach ( $fields as $id => $field ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $field[1],
				'sanitize_callback' => $field[2],
			)
		);
		$wp_customize->add_control(
			$id,
			array(
				'label'   => $field[0],
				'section' => 'kn_home',
				'type'    => 'kn_hero_text' === $id ? 'textarea' : 'text',
			)
		);
	}
}
add_action( 'customize_register', 'kn_customize' );

/**
 * Fallback menu when no menu has been assigned yet.
 */
function kn_fallback_menu() {
	echo '<ul>';
	echo '<li><a href="' . esc_url( home_url( '/#lessons' ) ) . '">' . esc_html__( 'Lessons', 'keys-and-notes' ) . '</a></li>';
	echo '<li><a href="' . esc_url( home_url( '/#teacher' ) ) . '">' . esc_html__( 'About', 'keys-and-notes' ) . '</a></li>';
	echo '<li><a href="' . esc_url( home_url( '/#faq' ) ) . '">' . esc_html__( 'FAQ', 'keys-and-notes' ) . '</a></li>';
	echo '<li><a class="kn-btn kn-btn-primary" href="' . esc_url( get_theme_mod( 'kn_book_url', '#book' ) ) . '">' . esc_html__( 'Book a free lesson', 'keys-and-notes' ) . '</a></li>';
	echo '</ul>';
}
