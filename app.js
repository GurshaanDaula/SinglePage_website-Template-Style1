const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Route
app.get("/", (req, res) => {
    res.render("index", {
        siteTitle: "Template",
        heroTitle: "Basic template for a single page website",
        heroText:
            "A modern single-page website template built with EJS, CSS, and JavaScript. Clean layout, smooth scrolling, and a professional feel.",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});