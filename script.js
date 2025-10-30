// ======== GET DISPLAY ELEMENT ========
    const display = document.getElementById('display');

    // ======== APPEND VALUE TO DISPLAY ========
    function appendValue(value) {
      if (display.textContent === "0") {
        display.textContent = value; // Replace "0" with new input
      } else {
        display.textContent += value; // Add to existing text
      }
    }

    // ======== CLEAR THE DISPLAY ========
    function clearDisplay() {
      display.textContent = "0";
    }

    // ======== DELETE LAST CHARACTER ========
    function deleteLast() {
      if (display.textContent.length > 1) {
        display.textContent = display.textContent.slice(0, -1);
      } else {
        display.textContent = "0"; // Reset to zero when empty
      }
    }

    // ======== CALCULATE THE RESULT ========
    function calculateResult() {
      try {
        // Use eval safely (in a controlled calculator context)
        let result = eval(display.textContent.replace('÷', '/').replace('×', '*'));
        display.textContent = result;
      } catch (error) {
        display.textContent = "Error";
      }
    }