const tailwindcss = require("tailwindcss")
const autoprefixer = require("autoprefixer")

module.exports = {
    plugins: [
        require('postcss-nested'),
        tailwindcss("./tailwind.config.js"),
        autoprefixer({ add: true, grid: true }),
    ]
};