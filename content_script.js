let style = document.createElement('style');
document.body.appendChild(style);

browser.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && 'recomended_scroll' in changes) {
        update(changes.recomended_scroll.newValue);
    }
});

function update(value) {
    if (value.checked) {
        style.innerText = '#secondary {overflow-y: auto; height: 300px; }';
    }
}

browser.storage.local.get('value').then(result => update(result.value));