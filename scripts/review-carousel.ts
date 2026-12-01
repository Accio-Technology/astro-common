function get<T extends Element>(root: ParentNode, selector: string): T | null {
    return root.querySelector<T>(selector);
}

export function init(): void {
    document.querySelectorAll<HTMLElement>('[data-review-carousel]').forEach((carousel) => {
        if (carousel.hasAttribute('data-review-ready')) return;
        carousel.setAttribute('data-review-ready', '');

        const dialog = carousel.querySelector<HTMLDialogElement>('[data-review-dialog]');
        if (!dialog) return;

        const closeButton = get<HTMLButtonElement>(dialog, '[data-review-close]');
        const name = get<HTMLElement>(dialog, '[data-dialog-name]');
        const time = get<HTMLElement>(dialog, '[data-dialog-time]');
        const text = get<HTMLElement>(dialog, '[data-dialog-text]');
        const avatar = get<HTMLImageElement>(dialog, '[data-dialog-avatar]');
        const initials = get<HTMLElement>(dialog, '[data-dialog-initials]');
        const stars = get<HTMLElement>(dialog, '[data-dialog-stars]');
        const starIcons = Array.from(carousel.querySelectorAll<SVGElement>('[data-dialog-star]'));

        if (!closeButton || !name || !time || !text || !avatar || !initials || !stars) return;

        let trigger: HTMLElement | null = null;
        let previousOverflow = '';
        let open = false;

        const finishClose = (): void => {
            if (!open) return;
            open = false;
            carousel.removeAttribute('data-paused');
            document.body.style.overflow = previousOverflow;
            trigger?.focus({ preventScroll: true });
            trigger = null;
        };

        const closeDialog = (): void => {
            if (typeof dialog.close === 'function') {
                dialog.close();
            } else {
                dialog.removeAttribute('open');
                finishClose();
            }
        };

        carousel.querySelectorAll<HTMLElement>('[data-review-card]').forEach((card) => {
            card.addEventListener('click', () => {
                const cardAvatar = card.querySelector<HTMLImageElement>('[data-review-card-avatar]');
                const cardName = card.dataset.name ?? '';
                const cardRating = card.dataset.rating ?? '0';
                const rating = Math.max(0, Math.min(5, Math.round(Number(cardRating) || 0)));
                const cardText = card.dataset.text ?? '';

                name.textContent = cardName;
                time.textContent = card.dataset.time ?? '';
                text.textContent = cardText ? `“${cardText}”` : '';
                stars.setAttribute('aria-label', `${cardRating} out of 5 stars`);
                starIcons.forEach((star, index) => star.classList.toggle('is-filled', index < rating));

                const image = cardAvatar?.getAttribute('src') ?? '';
                if (image) {
                    avatar.src = image;
                    avatar.alt = '';
                    avatar.hidden = false;
                    initials.hidden = true;
                } else {
                    avatar.removeAttribute('src');
                    avatar.hidden = true;
                    initials.textContent = card.dataset.initials ?? '?';
                    initials.hidden = false;
                }

                trigger = card;
                previousOverflow = document.body.style.overflow;
                document.body.style.overflow = 'hidden';
                carousel.setAttribute('data-paused', 'true');
                open = true;

                if (typeof dialog.showModal === 'function') {
                    dialog.showModal();
                } else {
                    dialog.setAttribute('open', '');
                }
            });
        });

        closeButton.addEventListener('click', closeDialog);
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) closeDialog();
        });
        dialog.addEventListener('close', finishClose);
    });
}
