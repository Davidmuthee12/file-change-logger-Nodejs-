const fs = require("fs");
const EventEmitter = require("events");
const path = require("path");
const myEmitter = new EventEmitter();

const filePath = path.join(__dirname,"myFile.txt");
const logPath = path.join(__dirname,"logs.txt");

fs.watch(filePath, (eventType, filename) => {
        myEmitter.emit("fileChanged", {eventType, filename, time: new Date().toLocaleString()});
})  

myEmitter.on("fileChanged", (info) => {
    fs.appendFile(logPath, `file ${info.filename} changed at ${info.time} with event type ${info.eventType} \n`, (err) => {
        if(err) {
            console.log(err);
        } else {
            console.log("log updated");
        }
    })
})

console.log("watching file for changes.... Press Ctrl+C to stop.");