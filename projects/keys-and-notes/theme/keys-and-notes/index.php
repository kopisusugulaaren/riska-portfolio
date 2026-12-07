<?php
/**
 * Default template for posts, pages and archives.
 *
 * @package KeysAndNotes
 */

get_header();
?>
<div class="kn-wrap kn-content">
	<?php if ( have_posts() ) : ?>
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<article <?php post_class(); ?>>
				<?php if ( is_singular() ) : ?>
					<h1><?php the_title(); ?></h1>
				<?php else : ?>
					<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
				<?php endif; ?>
				<?php is_singular() ? the_content() : the_excerpt(); ?>
			</article>
		<?php endwhile; ?>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<h1><?php esc_html_e( 'Nothing here yet', 'keys-and-notes' ); ?></h1>
		<p><?php esc_html_e( 'Try the menu above to find lessons and contact details.', 'keys-and-notes' ); ?></p>
	<?php endif; ?>
</div>
<?php
get_footer();
