const { program } = require("commander");
const fs = require("fs/promises");
const chalk = require("chalk");
const QUOTE_FILE = "quotes.txt";

program
  .name("quotes")
  .description("CLI tool for inspiration")
  .version("0.1.0");

program
  .command("getQuote")
  .description("Retrieves a random quote")
  .action(async () => {
    // TODO: Pull a random quote from the quotes.txt file
    try {
      const quotes = await fs.readFile(QUOTE_FILE, "utf8");
      const lines = quotes.split("\n").filter(line => line.trim() !== "");
      const randomQuote = lines[Math.floor(Math.random() * lines.length)];
      const [quoteText, author] = randomQuote.split("|");
    // console log the quote and author
    // You may style the text with chalk as you wish
      console.log(chalk.green(`"${quoteText.trim()}"`));
      console.log(chalk.blue(`- ${author ? author.trim() : "Anonymous"}`));
    } catch (error) {
      console.log(chalk.red("Error reading quotes file:", error.message));
    }
  });

program
  .command("addQuote <quote> [author]")
  .description("adds a quote to the quote file")
  .action(async (quote, author) => {
    // TODO: Add the quote and author to the quotes.txt file
    // If no author is provided,
    // save the author as "Anonymous".
    try {
      const quoteAuthor = author || "Anonymous";
    // After the quote/author is saved,
    // alert the user that the quote was added.
    // You may style the text with chalk as you wish
    // HINT: You can store both author and quote on the same line using
    // a separator like pipe | and then using .split() when retrieving
    const newQuote = `${quote}|${quoteAuthor}\n`;
      await fs.appendFile(QUOTE_FILE, newQuote);
    console.log(chalk.green(`Quote added: "${quote}" - ${quoteAuthor}`));
    } catch (error) {
      console.log(chalk.red("Error adding quote:", error.message));
    }
  });

program.parse();
