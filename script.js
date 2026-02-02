// Task 1: Change heading text
    document.getElementById("heading").innerText = "Welcome to JavaScript DOM";

    // Task 2: Change paragraph text on button click
    function changeParagraph() {
      document.getElementById("para").innerText = "Paragraph text changed!";
    }

    // Task 3: Change background color
    function changeBackground() {
      document.body.style.backgroundColor = "lightblue";
    }

    // Task 4: Show alert message
    function showAlert() {
      alert("DOM is working!");
    }

    // Task 5: Update text using input field
    function updateText() {
      var inputValue = document.getElementById("userInput").value;
      document.getElementById("output").innerText = inputValue;
    }
