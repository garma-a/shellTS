import { createInterface } from "readline/promises";
async function main() {

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  while (true) {
    const prompt = await rl.question("$ ");
    const command = prompt.split(" ")[0], rest = prompt.split(" ").slice(1);

    switch (command) {
      case "exit":
        rl.close();
        return;
        break;
      case "echo":
        console.log(rest.join(" "));
        break;
      case "type":
        console.log(`${rest[0]} is a shell builtin`);
        break;

      default:
        console.log(`${prompt}: command not found`);
    }


  }
}


main();
