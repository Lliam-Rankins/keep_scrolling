let input = document.querySelector('input');

input.addEventListener('change', e => {
    document.querySelectorAll('[type="checkbox"]').forEach(item => {
        setRecomended(item);
    })
});

// Set the stored value of recomended_scroll
async function setRecomended(scroll) {
    // Store 
    browser.storage.local.set({state:scroll.checked}).then(()=>{
        console.log("Setting: " + scroll.checked);
    });
}

async function init() {
    // Retrive the stored state of Recomended Check
    browser.storage.local.get(["state"], function(result) {
        recomended_scroll.checked=result.state;
        console.log("Getting: " + recomended_scroll.checked);
    });

    // Set the html item to match the stored value
    input.recomended_scroll = recomended_scroll;
}

init().catch(e => console.error(e));

