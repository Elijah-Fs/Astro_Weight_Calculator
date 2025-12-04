    // Write your JavaScript code here! 
    var planets = [ 
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];
    
        // We are going to solve this by breaking the problem into three parts. 
        // Programmers like automating things, we'll populate the HTML drop down options using code, 
        // instead of having to type out all the values. 
        // Create a function that does the some math and gives us the new weight. 
        // Then create a function that responds when the user clicks on the button. 

        // 1. Populate the dropdown element with the data found in the planets array. 
        // The value of each option should be the planet's name. 
        // Use the following built-in methods: 
        // `.forEach` `document.createElement` `document.getElementById` `.appendChild` 

        //Create an option element
            //Add a label (planet name)
            //Add a value (floats)
            //Nest option in HTML select

        const planetNames = planets.map(planetData => planetData[0]).reverse();
        const gravityVals = planets.map(planetData => planetData[1]).reverse();

        const selectElement = document.getElementById("planets");
        
        for(let i = 0; i < planetNames.length; i++){
            const planet = planetNames[i];
            const option = document.createElement("option");
            option.textContent = planet;
            option.value = planet
            selectElement.appendChild(option);

        }
        
       
       
     

   

    function calculateWeight(weight, planetName) { 
        // 2. Write the code to return the correct weight 
        const baseWeight = Number(weight);
        const planetIndex = planetNames.indexOf(planetName)

        if (isNaN(baseWeight) || planetIndex === -1) {
            console.error("Invalid input or planet not found");
            return null;
        }

        const gravityMult = gravityVals[planetIndex];
        const newWeight = baseWeight * gravityMult;
        return newWeight
       
        

    } 
    function handleClickEvent(e) {

        let userWeight = document.getElementById("user-weight").value;
        console.log(userWeight);

        let planetName = document.getElementById("planets").value;
        console.log(planetName);

        const result = calculateWeight(userWeight, planetName);

        if (result !== null) {
            document.getElementById("output").textContent = `If you were on ${planetName}, you would weigh ${result.toFixed(2)}lbs!`;
        }


       } 
        
        

        // 3. Declare a variable called userWeight and assign the value of the user's weight. 

        // 4. Delcare a variable called planetName and assign the name of the selected planet from the drop down. 

        // 5. Declare a variable called result and assign the value of the new calculated weight. 

        // 6. Write code to display the message shown in the screenshot. 

     

        // 7. Set the #calculate-button element's onclick method to use the handleClickEvent function.

        // 8. Make it look nice by attaching  a style.css file to your index.html and writing some basic styling, 
        // feel free to add classes and id's to the HTML elements as you need, 
        // import.a google font and use it for some or all of the text on your page. 


        // Bonus Challenges 
        // 8. Reverse the drop down order so that the sun is first.