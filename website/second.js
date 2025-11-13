// Array of text lines to display progressively
const SecondText = [
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",

    
    


];

let SecondClickCount = 0; // Initialize a counter to track the current line number

// Function to add a line of text (same as before)
function addTextLine() {
    const displayArea = document.getElementById("textDisplayArea");
    // You might want to get rid of the button reference since we don't disable it anymore
    
    if (SecondClickCount < SecondText.length) {
        const newLine = SecondText[SecondClickCount];

        if (SecondClickCount === 0) {
            displayArea.innerText = newLine; 
        } else {
            displayArea.innerText += "\n" + newLine;
        }

        SecondClickCount++;
    }
}



// === NEW CODE FOR KEYBOARD INPUT ===

// Add an event listener to the entire document
document.addEventListener('keydown', function(event) {
    // Check if the key pressed was the space bar
    if (event.code === 'Space' || event.key === ' ') {
        // Prevent the default browser action (scrolling down the page)
        event.preventDefault(); 
        
        // Call the function that adds the text line
        addTextLine();
    }
});

// Listen for pointer (touch/pen) taps — only react for touch/pen to avoid duplicate mouse events
document.addEventListener('pointerup', function(event) {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
        // Prevent default behavior like scrolling
        event.preventDefault();
        addTextLine();
    }
});

// Fallback for older browsers that may not support pointer events
document.addEventListener('touchend', function(event) {
    event.preventDefault();
    addTextLine();
}, { passive: false });



