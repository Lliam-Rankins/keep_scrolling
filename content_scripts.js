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
        style.innerText = '#tabContent {overflow-y: auto; height: 80vh; overflow-x: hidden';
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
var recomended_videos_loaded = false;
var comments_loaded = false;
var description_loaded = false;
var expand_loaded = false;

var recomended_videos;
var comments;
var description;
var expand;

var side_bar;
var tabContent;

var tabActive;

// Add Secondary to tabs
async function tabify() {
    console.log(recomended_videos);
    console.log(comments);
    console.log(side_bar);

    // Delete original instances of elements
    comments.remove();
    description.remove();
    recomended_videos.remove();

    // Creating Tabs and Tab links, and tab content
    const tabs = document.createElement('div');
    tabs.class = "tab";

    // Making Buttons
    const descriptionButton = document.createElement("button");
    descriptionButton.className = "tabLink";
    descriptionButton.textContent = "Description";
    descriptionButton.addEventListener('click', function(){
        if (tabActive == description) return;
        description.style = "display:block;";
        tabActive.style = "display:none;";
        tabActive = description;
    });

    const recomendedButton = document.createElement("button");
    recomendedButton.className = "tabLink";
    recomendedButton.textContent = "Recomended";
    recomendedButton.addEventListener('click', function(){
        if (tabActive == recomended_videos) return;
        recomended_videos.style = "display:block;";
        tabActive.style = "display:none;";
        tabActive = recomended_videos;
    });

    const commentsButton = document.createElement("button");
    commentsButton.className = "tabLink";
    commentsButton.textContent = "Comments";
    commentsButton.addEventListener('click', function(){
        if (tabActive == comments) return;
        comments.style = "display:block;";
        tabActive.style = "display:none;";
        tabActive = comments;
    });

    tabs.append(recomendedButton);
    tabs.append(commentsButton);
    tabs.append(descriptionButton);


    // Making tab content Container
    tabContent = document.createElement("div");
    tabContent.id = "tabContent";


    /////////////////////////
    //  Page Setup
    /////////////////////////

    // Default to recomended_videos
    tabActive = recomended_videos

    // Adding Tab Buttons to Page
    side_bar.appendChild(tabs);
    side_bar.appendChild(tabContent);
    tabContent.append(comments);
    tabContent.append(recomended_videos);
    tabContent.append(description);

    comments.style = "display:none;";
    recomended_videos.style = "display:block;";
    description.style = "display:none;";


    // Click Description's Show more
    console
    expand.click();
}

// Func for Observer to Run when Mutation Observerd, gets comments, description, and recomended
var callback = function (mutationsList, observer) {
    for (let mutation of mutationsList) {
        // Mutations list non zero
        if (mutation.addedNodes.length) {

            // Check if the mutation is the secondary-inner
            if (!recomended_videos_loaded) {
                recomended_videos = document.getElementById("secondary-inner");
                if (recomended_videos) {
                    // Found Recomended Videos
                    recomended_videos_loaded = true;

                    // Set side bar to the parent
                    side_bar = recomended_videos.parentElement;
                }

                return;
            }

            // Check if comments has loaded
            if (!comments_loaded) {
                comments = document.getElementById("comments");
                if (comments) {
                    // Found Comments
                    comments_loaded = true;
                }

                return;
            }


            // Check if description has loaded
            if (!description_loaded) {
                description = document.getElementById("bottom-row");
                if (description) {
                    // Found Comments
                    description_loaded = true;
                }

                return;
            } 


            if (!expand_loaded) {
                expand = document.getElementById("expand");
                if (expand) {
                    //Found Expand Button
                    expand_loaded = true;
                }

                return;
            }

            

            // Found both, tabify and disconect observer
            if (comments_loaded && recomended_videos_loaded && description_loaded && expand_loaded) {
                tabify();

                console.log("Disconect");
                observer.disconnect();

                return;
            }
        }
    }
}

// Create Observer and tell it where to look and what to do if theres a change
var observer = new MutationObserver(callback);
observer.observe(document, {childList: true, subtree: true});