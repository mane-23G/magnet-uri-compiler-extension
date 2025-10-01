// console.log("Background script is running");

// chrome.action.onClicked.addListener(async (tab) => {
//     chrome.action.setBadgeText({
//       tabId: tab.id,
//       text: On,
//     });
// });

// if (nextState === "ON") {
//     // Insert the CSS file when the user turns the extension on
//     await chrome.scripting.executeScript({
//       files: ["content.js"],
//       target: { tabId: tab.id },
//     });
//   } else if (nextState === "OFF") {
//     // Remove the CSS file when the user turns the extension off
//     await chrome.scripting.removeCSS({
//       files: ["focus-mode.css"],
//       target: { tabId: tab.id },
//     });
//   }



chrome.action.onClicked.addListener(() => {

    chrome.scripting.executeScript({
        files: ["/scripts/content.js"],
        target: { tabId: tab.id }
    });

    // const obj = document.querySelector(".magnet");

    // if (obj) {
    //     console.log("object found:", obj);
    //     magnetlink += obj.href + "\n";
    //     console.log("Magnet Link:", magnetlink);
    //     // sendLinksToServer(magnetlink);
    // }
    console.log("extension clicked");
});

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
// };