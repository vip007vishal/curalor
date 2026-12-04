/**
 * CURALOR — jquery-interactions.js
 * jQuery: mobile nav drawer, accordions, back-to-top
 */

$(function () {
  /* ── Mobile Nav ── */
  const $toggle = $('.nav-toggle');
  const $drawer = $('.nav-drawer');
  const $body   = $('body');

  function openDrawer() {
    $toggle.addClass('open').attr('aria-expanded', 'true');
    $drawer.addClass('open');
    $body.addClass('menu-open');
  }
  function closeDrawer() {
    $toggle.removeClass('open').attr('aria-expanded', 'false');
    $drawer.removeClass('open');
    $body.removeClass('menu-open');
  }

  $toggle.on('click', function () {
    $(this).hasClass('open') ? closeDrawer() : openDrawer();
  });

  $drawer.find('a').on('click', closeDrawer);

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $drawer.hasClass('open')) {
      closeDrawer();
      $toggle.focus();
    }
  });

  /* ── Accordions ── */
  $(document).on('click', '.accord-btn', function () {
    const $item = $(this).closest('.accord-item');
    const wasOpen = $item.hasClass('open');

    // Close siblings
    $item.siblings('.accord-item').removeClass('open')
      .find('.accord-btn').attr('aria-expanded', 'false');

    if (wasOpen) {
      $item.removeClass('open');
      $(this).attr('aria-expanded', 'false');
    } else {
      $item.addClass('open');
      $(this).attr('aria-expanded', 'true');
    }
  });

  /* ── Back to top ── */
  const $btt = $('.btt');
  $(window).on('scroll', function () {
    $btt.toggleClass('show', $(this).scrollTop() > 400);
  });
  $btt.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 550);
  });
});
