const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
require("dotenv").config();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");

const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGO_LOCAL_URI)
  .then(() => console.log("successfully  connected to MongDB"))
  .catch((err) => console.error("connection error: ", err));

const Schema = mongoose.Schema;

const quoteSchema = new Schema({
  quote: {
    type: String,
    required: true,
    trim: true
  },
});

const Quote = mongoose.model("Quote", quoteSchema);

app
  .route("/")
  .get(async (req, res) => {
    try {
      const quotes = await Quote.find({});

      //best validation for an array
      if (quotes.length === 0){
        return res.status(404).send(`No quote found`)
    }

    res.json(quotes);
       
      // res.render("index", { Quote: quotes });
    } catch (err) {
      console.error("GET error: ", err);
      res.status(500).send("server error");
    }
  })

  .post(async (req, res) => {
    try {
      const { quote } = req.body;

    if ( !quote){
       return  res.send("a quote is required , try again ")
     } 

      const newQuote = await Quote.create({ quote: quote });

    //   Failsafe 
      if (!newQuote){
        return res.status(500).send(`Failed to create quote`)
    }

    res.status(201).json(newQuote);
        

      // res.redirect("/");
    } catch (err) {
      console.error("POST error: ", err);
      res.status(500).send("server error");
    }
  });

app.listen(port, () => console.log(`Quote server is live on port ${port}`));
