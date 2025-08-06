let style = document.createElement('style');
document.body.appendChild(style);

browser.storage.local.onChanged.addListener((changes, area) => {
    console.log("Hello");
    if (area === 'local' && 'recomended_scroll' in changes) {
        update(changes.recomended_scroll.newValue);
    }
});

function update(value) {
    console.log("Hi");
    if (value.checked) {
        style.innerText = '#secondary {overflow-y: auto; height: 300px; }';
    }
}

browser.storage.local.get('value').then(result => update(result.value));