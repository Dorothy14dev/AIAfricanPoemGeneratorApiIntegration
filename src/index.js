function displayPoem(response) {
  console.log("Poem generated");
  let poemElement = document.querySelector("#poem");

  new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 0,
    cursor: "",
  });
}

function generatePoem(event) {
  event.preventDefault();

  let instructionsInput = document.querySelector("#user-instructions");
  let apiKey = `a16ob917f988d0b7fd435d6b9d4a73ft`;
  let prompt = `Generate an African poem about ${"instructions"}`;
  let context = `You are a traditional poem expert who writes short, motivational poems. Generate a four-line poem in basic HTML and follow the user's instructions.Sign the poem with <div "SheCode Ai"> inside a <strong> element at the end of the poem not at the begining.`;

  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  console.log("Generating poem");
  console.log("Prompt:", prompt);
  console.log("Context:", context);

  axios.get(apiURL).then(displayPoem);
}

let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);
