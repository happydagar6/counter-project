// Initial State
let count = 0;

// Grab DOM Elements
const countElement = document.getElementById('count');
const errorMsg = document.getElementById('error-msg');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const clearBtn = document.getElementById('clear');

// Helper function to update the UI
function updateUI() {
    countElement.textContent = count;
    
    // Show "Clear" button if count > 0, otherwise hide it
    if (count > 0) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }
}

// Increment Logic
incrementBtn.addEventListener('click', () => {
    count++;
    errorMsg.classList.remove('show'); // Hide error if it was visible
    updateUI();
});

// Decrement Logic
decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        errorMsg.classList.remove('show'); // Hide error on successful decrement
        updateUI();
    } else {
        // If count is 0, show the error message
        errorMsg.classList.add('show');
    }
});

// Clear Logic
clearBtn.addEventListener('click', () => {
    count = 0;
    errorMsg.classList.remove('show'); // Hide error just in case
    updateUI();
});

// Initialize UI on page load
updateUI();