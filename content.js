console.log("Content script is running");
// let magnetlink = "";
// const obj = document.querySelector(".magnet");

// if (obj) {
//     console.log("object found:", obj);
//     magnetlink += obj.href + "\n";
//     console.log("Magnet Link:", magnetlink);
// }

// function sendLinksToServer(magnetlink) {
//     fetch('http://localhost:3000/write-to-file', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({content: magnetlink})
//     })
//     .then(response => {
//         if (!response.ok) {
//             throw new Error("unable to write to file");
//         }
//         return response.json();
//     })
//     .then(data => {
//         console.log('Response from server:', data);
//     })
//     .catch(error => {
//         console.error('Error:', error);
//     });
// }
