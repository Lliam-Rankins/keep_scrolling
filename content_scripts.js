// Set browser if not set
if (typeof browser === "undefined") {
    var browser = chrome;
}


////////////////////////////
//
//  Scrollable Func
//
////////////////////////////

let style = document.createElement('style');
document.body.appendChild(style);

const options = {};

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


////////////////////////
//
//  Tab Functionality
//
////////////////////////

// Func for Observer to Run when Mutation Observerd
var callback = function (mutationsList, observer) {
    for (let mutation of mutationsList) {
        if (mutation.addedNodes.length) {
            var secondaryCol = document.getElementById("secondary");
            if (secondaryCol) {
                console.log(secondaryCol);
                var div=document.createElement("h1"); 
                secondaryCol.appendChild(div); 
                div.innerText="This is a Blue Heading"
                observer.disconnect();
                return;
            }
        }
    }
}

// Create Observer and tell it where to look and what to do if theres a change
var observer = new MutationObserver(callback);
observer.observe(document, {childList: true, subtree: true});



// console.log(secondaryCol);

// 







// style.innerText = '#secondary {overflow-y: auto; height: 300px; }';

// browser.storage.local.get('recomended_scroll_state').then(result => update(result.value));