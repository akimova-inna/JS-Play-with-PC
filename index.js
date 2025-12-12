const input = document.querySelector('#guess');
const button = document.querySelector('#btn');
const answer = Math.floor(Math.random()*20)+1;

input.addEventListener('keypress', function(e){
    if (e.keyCode === 13)
    play();
})

button.addEventListener('click', play)

function play() {
    const userNumber = document.querySelector('#guess').value;
    if (userNumber <1 || userNumber > 20) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Write a number 1-20!",
          });
    }
    else if (isNaN (userNumber)) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Write a number, not a text",
          });
    }
    else {
        if (userNumber < answer) {
            Swal.fire("Write a higher number");
        }
        else if (userNumber > answer) {
            Swal.fire("Write a lower number");
        }
        else {
            Swal.fire({
                title: "Congratulations!",
                text: "It's a match!",
                imageUrl: "https://images.unsplash.com/photo-1569705460033-cfaa4bf9f822?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2lufGVufDB8fDB8fHww",
                imageWidth: 600,
                imageHeight: 400,
              });
        }
    }
}