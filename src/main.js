import './styles.css';

const app = document.querySelector('#app');
const panels = {
    loading: document.createElement('section'),
    empty: document.createElement('section'),
    error: document.createElement('section'),
    stale: document.createElement('section'),
    data: document.createElement('section'),
};

for (const [state, panel] of Object.entries(panels)) {
    panel.className = `state-panel state-${state}`;
    panel.setAttribute('aria-live', 'polite');
}

const skeleton = document.createElement('div');
skeleton.className = 'skeleton';
skeleton.setAttribute('aria-label', 'Loading');
panels.loading.append(skeleton);

const emptyMessage = document.createElement('p');
emptyMessage.textContent = 'Nothing to show right now.';
const retryButton = document.createElement('button');
retryButton.type = 'button';
retryButton.textContent = 'Try again';
retryButton.addEventListener('click', () => showState('data'));
panels.empty.append(emptyMessage, retryButton);

const errorMessage = document.createElement('p');
errorMessage.textContent = 'This widget could not be displayed.';
const retryError = document.createElement('button');
retryError.type = 'button';
retryError.textContent = 'Retry';
retryError.addEventListener('click', () => showState('data'));
panels.error.append(errorMessage, retryError);

const staleMessage = document.createElement('p');
staleMessage.textContent = 'Showing saved content.';
panels.stale.append(staleMessage);

const heading = document.createElement('h1');
heading.textContent = 'Studio One';
panels.data.append(heading);
app.replaceChildren(...Object.values(panels));

function showState(state) {
    for (const [key, panel] of Object.entries(panels)) {
        panel.classList.toggle('is-visible', key === state);
    }
}

function applyTheme() {
    const color = getComputedStyle(document.documentElement).getPropertyValue('--brand-blue').trim();
    if (color) heading.style.color = color;
}

showState('data');
applyTheme();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener?.('change', applyTheme);
const themeObserver = new MutationObserver(applyTheme);
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

function initFdc3() {
    if (typeof window.fdc3 === 'undefined') return;
    try {
        window.fdc3.addContextListener('fdc3.instrument', (context) => {
            try {
                // This static heading has no instrument-specific content to update.
                if (context?.type !== 'fdc3.instrument') return;
            } catch {
                // Keep the widget usable if a delivered context is malformed.
            }
        });
    } catch {
        // FDC3 is optional in preview and standalone contexts.
    }
}

initFdc3();
