// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// Hello API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});


// ----- TIMESTAMP MICROSERVICE ENDPOINTS -----

app.get("/api/:date?", function (req, res) {
  const dateParam = req.params.date;
  let date;

  // Scenario 1: Empty date parameter -> Return current time
  if (!dateParam) {
    date = new Date();
  } else {
    // Scenario 2: Unix timestamp string check (all numeric digits)
    // If it's a pure number string, cast it into an integer
    if (/^\d+$/.test(dateParam)) {
      date = new Date(parseInt(dateParam, 10));
    } else {
      // Scenario 3: Regular date string format parser
      date = new Date(dateParam);
    }
  }

  // Handle errors for structural mismatches / Invalid Date returns
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Final structured success payload mapping
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// ---------------------------------------------


// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});