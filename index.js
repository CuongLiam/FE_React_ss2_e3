const typeConsole = (log = "log") =>{
    if (log === "log"){
        console.log(`đây là type: log`);
    }
    else if (log === "warm"){
        console.warn(`đây là type: warm`);
    }
    else {
        console.error(`đây là type: error`);
    }
}

typeConsole();
typeConsole("log");
typeConsole("warm");
typeConsole("error");