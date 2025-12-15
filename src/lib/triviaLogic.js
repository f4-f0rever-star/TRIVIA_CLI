import chalk from "chalk";
import { select } from "@inquirer/prompts";
import gameState from "./state.js";
import { questions } from "./quiz.js";

export async function showMainMenu(gameState) {
    const action = await select({
        message: "Main Menu",
        choices: [
            { name: "Start Trivia", value: "start" },
            { name: "See Stats", value: "stats" },
            { name: "Reset Stats", value: "reset" },
            { name: "Quit", value: "quit" },
        ],
    });

    switch (action) {
        case "start": 
            await startTrivia(gameState);
            break;
        case "stats": 
            showHistory(gameState);
            await select({message: "Press Enter to go back", choices:[{ name: "Back", value: "back" }]});
            showMainMenu(gameState);
            break;
        case "reset":
            resetHistory(gameState);
            console.log(chalk.blue("Stats have been reset."));
            showMainMenu(gameState);
            break;
        case "quit":
            console.log("Sayonara!");
            process.exit(0);
    }
}

export async function startTrivia(gameState) {
    for (let i = 0; i < questions.length; i++) {
        const question = questions[i];
        console.log(chalk.blue(`Question ${i + 1}: ${question.prompt}`));
    const userAnswer = await select ({
        message: "Pick an answer",
        choices: question.choices.map(c => ({ name: c, value: c,}))
    });
    
    // was correct? feedback

    const wasCorrect = userAnswer === question.answer

    if (wasCorrect) {
        console.log(chalk.green("Yayyy! You got it!"))
    } else {
        console.log(chalk.red("Ooops! Try again!"))
    }
    
    gameState.history.push({
        question: question.prompt,
        userAnswer,
        correctAnswer: question.answer,
        wasCorrect,
    });
    }

    console.log("Quiz complete!!!!! yassss!!!")

    await showMainMenu(gameState)
}

export function showHistory(gameState) {
    const history = gameState.history;

    if (!history || history.length === 0) {
        console.log(chalk.yellow("No history available yet."))
        return;
    }
    

    console.log(chalk("===== Questions History ====="))

    history.forEach((entry, index) => {
        console.log(chalk(`Question${index + 1}: ${entry.question}\n`));
        console.log(chalk(`Your answer: ${chalk.yellow(entry.userAnswer)}\n`));
        console.log(chalk(`Correct answer: ${chalk.green(entry.correctAnswer)}\n`));

        if (entry.wasCorrect) {
            console.log(chalk.green("Correct\n"))
        } else {
            console.log(chalk.red("Wrong!\n"))
        }
    });
};

export async function resetHistory(gameState) {
    gameState.history = []

    await showMainMenu(gameState)
}