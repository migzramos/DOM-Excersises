const title = document.getElementById('title')
const nameInput = document.getElementById('nameInput')
const ageInput = document.getElementById('ageInput')
const emailInput = document.getElementById('emailInput')
const output = document.getElementById('output')

// query selector
const description = document.querySelector('#description');
const button = document.querySelector('#btnClick');

button.addEventListener('click', () => {
    // get input values
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const ageNum = Number(age);
    const email = emailInput.value.trim();

    // display output
    output.innerHTML += `<h2>Button clicked!</h2>`;

    // conditional statement (loose equality)
    if (age == 18) {
        output.innerHTML += `<p>Welcome ${name}, you are now an adult! loose equality</p>`;
    } else {
        output.innerHTML += `<p>Hello ${name}, you are ${age} years old.</p>`;
    }

    // strict equality (convert to number first)
    if (ageNum === 18) {
        output.innerHTML += `<p>Welcome ${name}, you are now an adult! strict equality</p>`;
    } else {
        output.innerHTML += `<p>Hello ${name}, you are ${age} years old.</p>`;
    }

    // all fields filled?
    if (name !== "" && age !== "" && email !== "") {
        output.innerHTML += `<p>Hi my name is ${name}, I am ${age} years old and my email is ${email}.</p>`;
    } else {
        output.innerHTML += `<p>Please fill in all fields.</p>`;
    }
});
