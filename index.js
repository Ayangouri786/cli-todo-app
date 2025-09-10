import readline from "readline";
import { CLIENT_RENEG_LIMIT } from "tls";

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});

const todos = [];

let showMenu = () =>{
    console.log("\n 1. Add a Task ");
    console.log(" 2. View Tasks ");
    console.log(" 3. Exit");
    rl.question("\nChoose an option : ", handleInput);
}

const handleInput = (option) => {
    if(option === "1"){
        rl.question("Enter a Task : ", (todo) => {
            todos.push(todo);
            console.log("Task Added ",todo);
            showMenu();
        })
    }
    else if(option === "2"){
        console.log("\n Your Todo Lists.");
        todos.forEach((todo, index)=>{
            console.log(`${index+1}. ${todo}`);
        })
        showMenu();
    }
    else if(option === "3"){
        console.log("Good Bye.");
        rl.close();
    }
    else{
        console.log("Please Choose Valid Option.")
        showMenu();
    }
} 

showMenu();