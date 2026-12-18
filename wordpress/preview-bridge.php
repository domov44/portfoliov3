<?php
/**
 * Plugin Name: Preview Bridge
 * Description: Sends WordPress admin previews to the headless Next.js site.
 * Version: 1.0.0
 */

add_filter('preview_post_link', 'preview_bridge_filter_preview_link', 10, 2);
add_action('admin_post_preview_bridge_launch', 'preview_bridge_launch');

function preview_bridge_filter_preview_link($preview_link, $post) {
    if (!in_array($post->post_type, array('page', 'work'), true)) {
        return $preview_link;
    }

    $bridge_url = add_query_arg(
        array(
            'action' => 'preview_bridge_launch',
            'post_id' => $post->ID,
        ),
        admin_url('admin-post.php')
    );

    return wp_nonce_url($bridge_url, 'preview_bridge_' . $post->ID);
}

function preview_bridge_launch() {
    $post_id = isset($_GET['post_id']) ? absint($_GET['post_id']) : 0;
    $post = get_post($post_id);

    if (!$post || !in_array($post->post_type, array('page', 'work'), true)) {
        wp_die('Preview content not found.', 'Preview unavailable', array('response' => 404));
    }

    check_admin_referer('preview_bridge_' . $post_id);

    if (!current_user_can('manage_options') || !current_user_can('edit_post', $post_id)) {
        wp_die('Administrator access is required.', 'Preview unavailable', array('response' => 403));
    }

    if (!defined('PREVIEW_SECRET') || !defined('PREVIEW_NEXT_URL')) {
        wp_die('Preview bridge is not configured.', 'Preview unavailable', array('response' => 500));
    }

    $payload = array(
        'id' => (int) $post->ID,
        'type' => $post->post_type,
        'slug' => $post->post_name,
        'iat' => time(),
        'exp' => time() + 60,
        'sub' => get_current_user_id(),
    );
    $encoded_payload = rtrim(strtr(base64_encode(wp_json_encode($payload)), '+/', '-_'), '=');
    $signature = hash_hmac('sha256', $encoded_payload, PREVIEW_SECRET);
    $ticket = $encoded_payload . '.' . $signature;

    nocache_headers();
    header('X-Robots-Tag: noindex, nofollow', true);
    ?>
    <!doctype html>
    <html lang="en">
    <meta charset="utf-8">
    <title>Opening preview</title>
    <body>
    <form method="post" action="<?php echo esc_url(PREVIEW_NEXT_URL); ?>">
        <input type="hidden" name="ticket" value="<?php echo esc_attr($ticket); ?>">
        <button type="submit">Open preview</button>
    </form>
    <script>document.forms[0].submit();</script>
    </body>
    </html>
    <?php
    exit;
}