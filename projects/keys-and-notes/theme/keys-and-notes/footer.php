<?php
/**
 * Site footer.
 *
 * @package KeysAndNotes
 */
?>
</main>
<footer class="kn-footer">
	<div class="kn-wrap">
		<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?></span>
		<span><?php esc_html_e( 'Theme by Riska Nanda Istiqomah (concept project)', 'keys-and-notes' ); ?></span>
	</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
