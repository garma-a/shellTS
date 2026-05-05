import { createInterface } from "readline/promises";

const validCommandsSet = new Set(["echo", "type", "exit"]);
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
        if (validCommandsSet.has(rest[0]))
          console.log(`${rest[0]} is a shell builtin`);
        else console.log(`${rest[0]} not found`);
        break;

      default:
        console.log(`${prompt}: command not found`);
    }


  }
}


main();
