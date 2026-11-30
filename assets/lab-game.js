const gameToggle = document.querySelector('#game .game-toggle');

if (gameToggle) {
    const screen = document.getElementById(gameToggle.getAttribute('aria-controls'));
    const standaloneLink = document.querySelector('#game .game-standalone');
    const openLabel = gameToggle.textContent;

    gameToggle.addEventListener('click', () => {
        const isOpening = screen.hidden;
        screen.hidden = !isOpening;
        gameToggle.setAttribute('aria-expanded', String(isOpening));
        gameToggle.textContent = isOpening ? gameToggle.dataset.closeLabel : openLabel;

        if (!isOpening) {
            screen.replaceChildren();
            return;
        }

        const frame = document.createElement('iframe');
        frame.title = screen.dataset.gameTitle;
        frame.src = standaloneLink.href;
        screen.append(frame);
    });

    gameToggle.hidden = false;
}
