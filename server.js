const express = require('express');
const bodyParser = require('body-parser');
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

app.post('/write-to-file', async (req, res) => {
    const data = req.body.content; 

    try {
        var fd = fs.openSync('showlist.xml', 'w+');
    } catch(err) {
        console.log(err);
    }
    console.log("data that is written: " , data);

    // console.log('Writing to file: \n', req.body.data);

    fs.writeFile(fd, data, (err) => {
        if (err) {
            console.log(err);
        }
    })

    console.log("Wrote to file");

    res.json({ message: "Wrote to file"});
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
