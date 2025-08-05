let input = document.querySelector('input');

input.addEventListener('change', e => setRecomended);

async function setRecomended(recomended_scroll) {
    console.log("Setting Recomended");
    await browser.storage.local.set({recomende_scroll});
}

async function testing() {
    console.log("Test, Check");
}

async function init() {

    // alert("Hello");

    // console.log(browser.local.storage.get('recomended_scroll'));

    let {recomended_scroll} = browser.local.storage.get('recomended_scroll');

    // // console.log(recomended_scroll); 
    // if (!recomended_scroll) {
    //     document.getElementById("recomended_scroll").checked = true;
    // }

    input.recomended_scroll = recomended_scroll;
    setRecomended(recomended_scroll);
}

init().catch(e => console.error(e));

