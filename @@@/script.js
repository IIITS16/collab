const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = e.target.innerText;
        console.log(`User clicked: ${buttonText}`);
    });
});