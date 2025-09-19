const optionsForm = document.getElementById("optionsForm");
const options = {};

// Set Browser
if (typeof browser === "undefined") {
    var browser = chrome;
}

// On change of recomended_scroll
optionsForm.recomended_scroll.addEventListener("change", (event) => {
  options.recomended_scroll = event.target.checked;
  browser.storage.sync.set({ options });
});



// Startup Function
async function init() {
    const data = await browser.storage.sync.get("options");
    Object.assign(options, data.options);
    optionsForm.recomended_scroll.checked = Boolean(options.recomended_scroll);

    console.log(data);
}

// Run Extension Startup
init().catch(e => console.error(e));