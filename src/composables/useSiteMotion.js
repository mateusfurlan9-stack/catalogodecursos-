import {nextTick, onMounted, onUnmounted, watch} from 'vue';

// Keep content visible by default; animate only elements entering the viewport.
export function useSiteMotion(route) {
  let observer;
  let preference;
  let classObserver;
  let stopRouteWatch;
  let disposed = false;
  const active = new Set();
  const reduced = () => preference?.matches || document.documentElement.classList.contains('reduce-motion');
  const cancel = () => {for (const animation of active) animation.cancel(); active.clear();};
  const syncPreference = () => {if (reduced()) cancel();};
  const refresh = async () => {
    await nextTick();
    if (disposed) return;
    observer?.disconnect();
    cancel();
    if (!('IntersectionObserver' in window) || reduced()) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduced() || typeof entry.target.animate !== 'function') continue;
        const animation = entry.target.animate([
          {opacity: 0, transform: 'translateY(18px)'},
          {opacity: 1, transform: 'translateY(0)'}
        ], {duration: 620, easing: 'cubic-bezier(.2,.7,.2,1)'});
        active.add(animation);
        animation.onfinish = animation.oncancel = () => active.delete(animation);
      }
    }, {threshold: 0, rootMargin: '0px 0px -24px 0px'});
    const selectors = [
      '.course-heading', '.course-story-section', '.course-curriculum',
      '.course-program', '.course-prices', '.course-cross-invite', '.course-interest-highlight',
      '.information-links', '.course-dates-contact', '.course-voucher', '.agenda-voucher',
      '.website-service-section','.website-contact','.agenda-feature-group', '.agenda-personalization', '.voucher-choice-notice',
      '.history-page > section', '.history-page > img', '.teen-highlights > section',
      '.faq-answer', '.gallery > button', '.review-image', '.agenda-return-links'
    ];
    const targets = [...document.querySelectorAll(selectors.map(s => 'main:not(.home) '+s).join(','))];
    // Avoid two independent reveal animations on a card and its parent.
    const targetSet = new Set(targets);
    for (const target of targets) {
      let parent = target.parentElement;
      while (parent && !targetSet.has(parent)) parent = parent.parentElement;
      if (!parent) observer.observe(target);
    }
  };
  onMounted(() => {
    preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    preference.addEventListener?.('change', syncPreference);
    classObserver = new MutationObserver(syncPreference);
    classObserver.observe(document.documentElement, {attributes: true, attributeFilter: ['class']});
    stopRouteWatch = watch(route, refresh, {flush: 'post'});
    refresh();
  });
  onUnmounted(() => {
    disposed = true;
    observer?.disconnect();
    classObserver?.disconnect();
    preference?.removeEventListener?.('change', syncPreference);
    stopRouteWatch?.();
    cancel();
  });
}
