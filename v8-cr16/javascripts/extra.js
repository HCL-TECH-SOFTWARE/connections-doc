// Mimic the onetrust style insert

window.addEventListener("load", (_) => {
    
    let style = document.querySelector("#onetrust-style");
    
    if (!style) {
        style = document.createElement("style");
        style.id = "onetrust-style";
        document.head.insertAdjacentElement("beforeend", style);
    }
    
    //style.innerHTML = "*, html, body { background-color: #000 !important; color: #fff !important; }"
})

// Fix the removed style tag

let __gStyles;

// Subscribe to the document$ to know that there was a site reload
// Restore the removed style from the global variable
window.document$.subscribe(function() {
    if (!__gStyles) return;
    if (document.head.querySelector("#onetrust-style")) return;
    document.head.insertAdjacentElement("beforeend", __gStyles);
})

// Subscribe to the location$ to know that the location change was invoked
// On first location change get the style (it's not removed yet) and assign it to the global variable
window.location$.subscribe(function() {
    let style = document.head.querySelector("#onetrust-style");
    if (!style) return;
    if (__gStyles) return;
    __gStyles = style;
})


// Configuration property pages (title has the cfg-props class):
// - stop the indent of property descriptions at the "Parent topic" line (cfg-stop)
// - do not indent content that sits under a heading other than a property (#### heading),
//   for example a ### section that follows a property (cfg-end)
// The classes are styled in stylesheets/style.css.
window.document$.subscribe(function() {
    document.querySelectorAll("h1.cfg-props").forEach(function(title) {
        let inProperty = false;
        Array.from(title.parentElement.children).forEach(function(el) {
            if (/^H[1-6]$/.test(el.tagName)) {
                inProperty = el.tagName === "H4";
            } else if (el.tagName === "P" && /^\s*Parent topic:/i.test(el.textContent)) {
                el.classList.add("cfg-stop");
            } else if (!inProperty) {
                el.classList.add("cfg-end");
            }
        });
    });
});
