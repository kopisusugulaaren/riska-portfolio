<?php
/**
 * Home page template.
 *
 * @package KeysAndNotes
 */

get_header();

$kn_book = get_theme_mod( 'kn_book_url', '#book' );

$kn_packages = array(
	array(
		'name'     => __( 'Taster', 'keys-and-notes' ),
		'price'    => '0',
		'per'      => __( 'first lesson', 'keys-and-notes' ),
		'items'    => array( __( '30-minute meet & play', 'keys-and-notes' ), __( 'Level check', 'keys-and-notes' ), __( 'Personal lesson plan', 'keys-and-notes' ) ),
		'featured' => false,
	),
	array(
		'name'     => __( 'Weekly', 'keys-and-notes' ),
		'price'    => '160',
		'per'      => __( 'per month', 'keys-and-notes' ),
		'items'    => array( __( '4 × 45-minute lessons', 'keys-and-notes' ), __( 'Practice videos', 'keys-and-notes' ), __( 'Free reschedule (24h notice)', 'keys-and-notes' ) ),
		'featured' => true,
	),
	array(
		'name'     => __( 'Exam prep', 'keys-and-notes' ),
		'price'    => '220',
		'per'      => __( 'per month', 'keys-and-notes' ),
		'items'    => array( __( '4 × 60-minute lessons', 'keys-and-notes' ), __( 'Theory and aural training', 'keys-and-notes' ), __( 'Mock exam before the real one', 'keys-and-notes' ) ),
		'featured' => false,
	),
);

$kn_faq = array(
	__( 'Do I need my own piano?', 'keys-and-notes' )        => __( 'A keyboard with 61 or more touch-sensitive keys is enough to start. We can recommend options for every budget.', 'keys-and-notes' ),
	__( 'What age can children start?', 'keys-and-notes' )   => __( 'Most children are ready from about five years old. The free taster lesson helps us check.', 'keys-and-notes' ),
	__( 'Are online lessons as good?', 'keys-and-notes' )    => __( 'For most students, yes. We use two cameras so you can see both hands and the music clearly.', 'keys-and-notes' ),
	__( 'Can I cancel anytime?', 'keys-and-notes' )          => __( 'Monthly plans can be cancelled before the next month starts, no fees.', 'keys-and-notes' ),
);
?>

<section class="kn-hero">
	<div class="kn-wrap">
		<div>
			<p class="kn-eyebrow"><?php esc_html_e( 'Piano lessons · Studio & online', 'keys-and-notes' ); ?></p>
			<h1><?php echo esc_html( get_theme_mod( 'kn_hero_title', 'Piano lessons that fit your life.' ) ); ?></h1>
			<p class="kn-lead"><?php echo esc_html( get_theme_mod( 'kn_hero_text', 'Friendly one-to-one lessons for children and adults, in the studio or online. First lesson free.' ) ); ?></p>
			<div class="kn-actions">
				<a class="kn-btn kn-btn-primary" href="<?php echo esc_url( $kn_book ); ?>"><?php esc_html_e( 'Book a free lesson', 'keys-and-notes' ); ?></a>
				<a class="kn-btn kn-btn-outline" href="#lessons"><?php esc_html_e( 'See lesson plans', 'keys-and-notes' ); ?></a>
			</div>
		</div>
		<div class="kn-keys" aria-hidden="true">
			<div class="kn-keys-row">
				<span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
				<i style="left:7%"></i><i style="left:17%"></i><i style="left:37%"></i><i style="left:47%"></i><i style="left:57%"></i><i style="left:77%"></i><i style="left:87%"></i>
			</div>
		</div>
	</div>
</section>

<section class="kn-section alt" id="lessons">
	<div class="kn-wrap">
		<div class="kn-section-head">
			<p class="kn-eyebrow"><?php esc_html_e( 'Lesson plans', 'keys-and-notes' ); ?></p>
			<h2><?php esc_html_e( 'Simple plans, no long contracts', 'keys-and-notes' ); ?></h2>
		</div>
		<div class="kn-packages">
			<?php foreach ( $kn_packages as $kn_package ) : ?>
				<article class="kn-package<?php echo $kn_package['featured'] ? ' featured' : ''; ?>">
					<h3><?php echo esc_html( $kn_package['name'] ); ?></h3>
					<p class="kn-price">$<?php echo esc_html( $kn_package['price'] ); ?> <small><?php echo esc_html( $kn_package['per'] ); ?></small></p>
					<ul>
						<?php foreach ( $kn_package['items'] as $kn_item ) : ?>
							<li><?php echo esc_html( $kn_item ); ?></li>
						<?php endforeach; ?>
					</ul>
					<a class="kn-btn <?php echo $kn_package['featured'] ? 'kn-btn-primary' : 'kn-btn-outline'; ?>" href="<?php echo esc_url( $kn_book ); ?>"><?php esc_html_e( 'Choose this plan', 'keys-and-notes' ); ?></a>
				</article>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<section class="kn-section" id="teacher">
	<div class="kn-wrap kn-teacher">
		<div class="kn-portrait" aria-hidden="true">EV</div>
		<div>
			<p class="kn-eyebrow"><?php esc_html_e( 'Your teacher', 'keys-and-notes' ); ?></p>
			<h2><?php esc_html_e( 'Hi, I\'m Elena.', 'keys-and-notes' ); ?></h2>
			<p><?php esc_html_e( 'I teach classical, pop and jazz piano to beginners and returning players. Lessons are patient, practical and built around the music you want to play.', 'keys-and-notes' ); ?></p>
			<ul>
				<li><?php esc_html_e( 'Students from age 5 to 75', 'keys-and-notes' ); ?></li>
				<li><?php esc_html_e( 'Exam preparation for all grades', 'keys-and-notes' ); ?></li>
				<li><?php esc_html_e( 'Evening and weekend slots', 'keys-and-notes' ); ?></li>
			</ul>
		</div>
	</div>
</section>

<section class="kn-section alt kn-faq" id="faq">
	<div class="kn-wrap" style="max-width:820px">
		<div class="kn-section-head">
			<p class="kn-eyebrow"><?php esc_html_e( 'FAQ', 'keys-and-notes' ); ?></p>
			<h2><?php esc_html_e( 'Questions parents and students ask', 'keys-and-notes' ); ?></h2>
		</div>
		<?php foreach ( $kn_faq as $kn_q => $kn_a ) : ?>
			<details><summary><?php echo esc_html( $kn_q ); ?></summary><p><?php echo esc_html( $kn_a ); ?></p></details>
		<?php endforeach; ?>
	</div>
</section>

<section class="kn-section" id="book">
	<div class="kn-wrap">
		<div class="kn-cta">
			<h2><?php esc_html_e( 'Your first lesson is on us.', 'keys-and-notes' ); ?></h2>
			<p><?php esc_html_e( 'Book a free 30-minute taster and leave with a plan made for you.', 'keys-and-notes' ); ?></p>
			<a class="kn-btn" href="<?php echo esc_url( $kn_book ); ?>"><?php esc_html_e( 'Book a free lesson', 'keys-and-notes' ); ?></a>
		</div>
	</div>
</section>

<?php
get_footer();
