/*  gallery.js
 *  ─────────────────────────────────────────────
 *  Interactive Photo Gallery – JavaScript logic
 *  Provides: upDate(), unDo(), addTabIndex()
 *  ─────────────────────────────────────────────
 */

// ── Constants ────────────────────────────────
var ORIGINAL_TEXT = "Hover over an image below to display it here.";

// ── upDate(previewPic) ──────────────────────
// Called on mouseover / focus of a thumbnail.
// Updates the #image div background and text.
function upDate(previewPic) {
    var imageDiv = document.getElementById("image");

    // Set background image to the thumbnail's src
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

    // Set the text to the thumbnail's alt text
    imageDiv.innerHTML = previewPic.alt;

    // Add the "active" class for the CSS overlay
    imageDiv.classList.add("active");

    // Verification log
    console.log("upDate triggered – displaying: " + previewPic.alt);
}

// ── unDo() ──────────────────────────────────
// Called on mouseleave / blur of a thumbnail.
// Resets the #image div to its default state.
function unDo() {
    var imageDiv = document.getElementById("image");

    // Reset background image to empty URL
    imageDiv.style.backgroundImage = "url('')";

    // Reset the text to the original message
    imageDiv.innerHTML = ORIGINAL_TEXT;

    // Remove the "active" class
    imageDiv.classList.remove("active");

    // Verification log
    console.log("unDo triggered – preview reset");
}

// ── addTabIndex() ────────────────────────────
// Called via the body onload event.
// Dynamically adds tabindex to every thumbnail
// so keyboard users can Tab through them.
function addTabIndex() {
    var thumbnails = document.querySelectorAll("#thumbnails img");

    for (var i = 0; i < thumbnails.length; i++) {
        thumbnails[i].setAttribute("tabindex", "0");
    }

    console.log("addTabIndex – tabindex added to " + thumbnails.length + " thumbnails");
}
