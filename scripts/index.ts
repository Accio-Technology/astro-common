/**
 * Barrel entry point for astro-common client behaviour.
 *
 *   <script>
 *     import '@common/scripts/index';
 *   </script>
 *
 * Self-initialises on import. Import the individual modules instead if you only
 * want one behaviour:
 *   import { init as initNav } from '@common/scripts/nav';
 */
import { init as initNav } from './nav';
import { init as initContactForms } from './contact-form';
import { init as initReviewCarousels } from './review-carousel';

export { initNav, initContactForms, initReviewCarousels };

function initAll(): void {
    initNav();
    initContactForms();
    initReviewCarousels();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll, { once: true });
} else {
    initAll();
}