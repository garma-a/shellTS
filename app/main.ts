import { createInterface } from "readline/promises";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();

const prompt = await rl.question("");
console.log(`${prompt}: command not found`);

rl.close();
