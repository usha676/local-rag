import { answer } from "./agent.js";

// Read argument: npm run ask -- "your question"
const questionFromArgs = process.argv.slice(2).join(" ");

async function main() {
  let question = questionFromArgs;

  if (!question) {
    process.stdout.write("Enter your question: ");
    question = await new Promise((resolve) => {
      process.stdin.once("data", (data) => resolve(data.toString().trim()));
    });
  }

  const res = await answer(question);
  console.log("\nAnswer:\n", res);
}

main();


  