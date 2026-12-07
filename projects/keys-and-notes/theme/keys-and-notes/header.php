<?php
/**
 * Site header.
 *
 * @package KeysAndNotes
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link screen-reader-text" href="#content"><?php esc_html_e( 'Skip to content', 'keys-and-notes' ); ?></a>

<header class="kn-header">
	<div class="kn-wrap">
		<a class="kn-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>">Keys <span>&amp;</span> Notes</a>
		<button class="kn-menu-toggle" type="button" aria-expanded="false" aria-controls="kn-nav"><?php esc_html_e( 'Menu', 'keys-and-notes' ); ?></button>
		<nav class="kn-nav" id="kn-nav" aria-label="<?php esc_attr_e( 'Primary', 'keys-and-notes' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'container'      => false,
					'fallback_cb'    => 'kn_fallback_menu',
				)
			);
			?>
		</nav>
	</div>
</header>
<main id="content">
