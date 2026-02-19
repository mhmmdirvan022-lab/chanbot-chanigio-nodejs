require("dotenv").config()
const Chanbot = require("./app/Chanbot")

const token = process.env.TELEGRAM_TOKEN
const options = {
    polling: true
}

console.log("Starting ChanBot...")
const chanbot = new Chanbot(token, options)

const main = () => {
    console.log("Checking feature....")
    chanbot.getHelp()
    chanbot.getStickerSet()
    chanbot.getGreeting()
    chanbot.getFollow()
    chanbot.getQuotes()
    chanbot.getNews()
    chanbot.getQuake()
    console.log("Feature ready!")
}

main()
console.log("Bot is ready now!")