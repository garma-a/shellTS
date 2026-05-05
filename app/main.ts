import { createInterface } from "readline/promises";


async function main() {

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  while (true) {
    const prompt = await rl.question("$ ");
    console.log(`${prompt}: command not found`);
  }


  rl.close();


}


main();
