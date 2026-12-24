// The address comes from "host_permissions" in manifest.json. To use a local server, change it there, for example to
// "http://localhost:3000/*", and reload the extension. Do not commit that change.
const server = new URL(chrome.runtime.getManifest().host_permissions[0]).origin;

const byId = (id) => document.getElementById(id);

/** The part of the address we may send, without the page someone is on, or null when it is not a public website. */
function publicOrigin(address) {
    if (!/^https?:/.test(address ?? '')) return null;
    const { hostname, origin } = new URL(address);
    const name = hostname.replace(/\.$/, '');
    const isPrivate =
        !name.includes('.') ||
        /^[\d.]+$/.test(name) ||
        /(^|\.)(local|localhost|internal|lan|home|corp|home\.arpa|fritz\.box)$/.test(name);
    return isPrivate ? null : origin;
}

function show(state, title = '') {
    for (const section of document.querySelectorAll('main > section')) section.hidden = section.id !== state;
    byId('title').textContent = title;
    byId('title').hidden = !title;
    byId('status').textContent = {
        blank: 'Open a website to see its summary.',
        failed: 'We could not get an answer from TOS Buddy.',
        found: `Summary of ${title}`,
        loading: 'Looking for a summary',
        missing: 'We have no summary for this website yet.',
    }[state];
}

function post(path, origin, seconds) {
    return fetch(server + path, {
        body: JSON.stringify({ url: origin }),
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        signal: AbortSignal.timeout(seconds * 1000),
    });
}

function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
}

function showSummary({ name, page, readOn, risks, sections, verdict }) {
    byId('verdict').textContent = verdict;
    byId('risks').replaceChildren(...risks.map((risk) => element('li', risk)));
    byId('sections').replaceChildren(
        ...sections.map(({ text, title }) => {
            const details = document.createElement('details');
            details.append(element('summary', title), element('p', text));
            return details;
        }),
    );
    byId('page').href = new URL(page, server).href;
    byId('readOn').textContent = new Date(readOn).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
    show('found', name);
}

async function lookUp(origin) {
    const { host } = new URL(origin);
    show('loading', host);
    try {
        const response = await post('/api/summaryTos', origin, 15);
        // Anything that is not our own JSON, such as a sign-in page of a hotel network, lands in the catch below.
        const answer = await response.json();
        if (response.ok) showSummary(answer);
        else if (response.status === 404 && answer.message) show('missing', host);
        else show('failed', host);
    } catch {
        show('failed', host);
    }
}

async function addWebsite(origin) {
    const button = byId('add');
    // aria-disabled instead of disabled keeps the keyboard focus on the button.
    if (button.ariaDisabled === 'true') return;
    const say = (text, isError) => {
        byId('addMessage').textContent = text;
        byId('addMessage').classList.toggle('error', isError);
    };

    button.ariaDisabled = 'true';
    button.textContent = 'Adding…';
    say('This can take up to a minute. Keep this window open to see the result.', false);

    const fallback = 'We could not add this website. Try again later.';
    try {
        const response = await post('/api/findTos', origin, 120);
        if (response.ok) {
            // Hiding the focused button would drop the keyboard focus.
            byId('title').focus();
            button.hidden = true;
            say('Sent. The summary will show here once it is published.', false);
            return;
        }
        const answer = await response.json();
        say(typeof answer.message === 'string' && answer.message ? answer.message : fallback, true);
    } catch {
        say(fallback, true);
    }
    button.ariaDisabled = 'false';
    button.textContent = 'Add this website';
}

const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
const origin = publicOrigin(tab?.url);
if (origin) {
    byId('add').addEventListener('click', () => addWebsite(origin));
    byId('retry').addEventListener('click', () => {
        byId('title').focus();
        void lookUp(origin);
    });
    await lookUp(origin);
} else {
    show('blank');
}
