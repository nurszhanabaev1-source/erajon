/**
 * Updates the #image display section with background image and text 
 * of the currently hovered/focused thumbnail.
 * 
 * @param {HTMLImageElement} previewPic - The thumbnail image element triggered.
 */
function upDate(previewPic) {
    console.log("Event Triggered: upDate");
    console.log("Source:", previewPic.src);
    console.log("Alt Text:", previewPic.alt);

    const imageDiv = document.getElementById('image');

    // Change the background image to the source of the hovered/focused thumbnail
    imageDiv.style.backgroundImage = `url('${previewPic.src}')`;

    // Update the text to display the alt text
    imageDiv.innerHTML = previewPic.alt;
}

/**
 * Reverts the #image display section to its original starting state.
 */
function unDo() {
    console.log("Event Triggered: unDo");

    const imageDiv = document.getElementById('image');

    // Reset background image to URL('') (hardcoded requirement)
    imageDiv.style.backgroundImage = "url('')";

    // Reset the text to the original state (hardcoded requirement)
    imageDiv.innerHTML = "Hover over an image below to display it here.";
}

/**
 * Dynamically iterartes through thumbnail class elements and adds 
 * a tabindex to each for keyboard navigation accessibility.
 */
function addTabIndexes() {
    console.log("Dynamically adding tabindex properties to image thumbnails");

    const thumbnails = document.querySelectorAll('.preview');

    // Iterate through elements using a for loop (loop requirement)
    for (let i = 0; i < thumbnails.length; i++) {
        thumbnails[i].setAttribute('tabindex', '0');
        console.log(`Added tabindex="0" to image index ${i}: ${thumbnails[i].alt}`);
    }
}

/**
 * Initialization function triggered by window load. 
 * Automatically sets up the gallery. 
 */
function initializeGallery() {
    console.log("Page loaded. Initializing accessibility properties...");
    // Trigger tabindex addition logic
    addTabIndexes();
}
