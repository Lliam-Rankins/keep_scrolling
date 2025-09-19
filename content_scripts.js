let style = document.createElement('style');
document.body.appendChild(style);

const options = {};

// Set browser if not set
if (typeof browser === "undefined") {
    var browser = chrome;
}

async function getValue() {
    const data = await browser.storage.sync.get("options");
    Object.assign(options, data.options);
    return Boolean(options.recomended_scroll)
}

async function update() {
    let scrollable = await getValue();
    console.log(scrollable);
    if (scrollable) {
        console.log("Scrollable True");
        style.innerText = '#secondary {overflow-y: auto; height: 500px; }';
    }
    else {
        console.log("Scrollable False");
        style.innerText = null;
    }
}

// There was a change in value
browser.storage.onChanged.addListener((changes, area) => {
    // Get values state
    // console.log(changes.options?.newValue);
    if (area === 'sync' && changes.options?.newValue) {
        update()
    }
});


update();

// style.innerText = '#secondary {overflow-y: auto; height: 300px; }';

// browser.storage.local.get('recomended_scroll_state').then(result => update(result.value));