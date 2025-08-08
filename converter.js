// Get convert button element
const converter = document.getElementById("convert-btn");

// Add click event listener to button
converter.addEventListener("click", function() {
    // Get input value from user
    const value = document.getElementById("inp").value;
    
    // Get all result div elements
    const meterFeet = document.getElementById("meter-feet");
    const litersGallons = document.getElementById("liters-gallons");
    const kilogramsPounds = document.getElementById("kilograms-pounds");

    // Calculate and display length conversion
    meterFeet.innerHTML = `<h2>Length (Meter/Feet)</h2>
    <p>${value} meters = ${(value * 3.28084).toFixed(2)} feet | 
    ${value} feet = ${(value / 3.28084).toFixed(2)} meters</p>`;

    // Calculate and display volume conversion
    litersGallons.innerHTML = `<h2>Volume (Liters/Gallons)</h2>
    <p>${value} liters = ${(value * 0.264172).toFixed(2)} gallons | 
    ${value} gallons = ${(value / 0.264172).toFixed(2)} liters</p>`;

    // Calculate and display mass conversion
    kilogramsPounds.innerHTML = `<h2>Mass (Kilograms/Pounds)</h2>
    <p>${value} kilograms = ${(value * 2.20462).toFixed(2)} pounds | 
    ${value} pounds = ${(value / 2.20462).toFixed(2)} kilograms</p>`;
})


