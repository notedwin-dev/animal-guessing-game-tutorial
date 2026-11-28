let animals = [
  {
    name: "Turtle",
    prob: 19.4,
  },
  {
    name: "Hedgehog",
    prob: 19.4,
  },
  {
    name: "Raccoon",
    prob: 19.4,
  },
  {
    name: "Elephant",
    prob: 19.4,
  },
  {
    name: "Cat",
    prob: 9.8,
  },
  {
    name: "Fox",
    prob: 6.5,
  },
  {
    name: "Pig",
    prob: 3.9,
  },
  {
    name: "Lion",
    prob: 2.2,
  }
]

let selectedAnimalsList = [];

let selectedAnimalsListElement = document.getElementById("selected-animals-list");

function selectAnimal(animalName) {
  //check if the current animalName that we are trying to select is already in out selectedAnimalsList
  if (selectedAnimalsList.includes(animalName)) {
    selectedAnimalsList = selectedAnimalsList.filter(item => item !== animalName);
  } else {
    console.log("before pushing " + animalName + " into array:", selectedAnimalsList)
    selectedAnimalsList.push(animalName);
    console.log("after pushing " + animalName + " into array:", selectedAnimalsList)
  }

  selectedAnimalsListElement.innerText = selectedAnimalsList
}

function getRandomAnimal() {
  const totalProb = animals.reduce((sum, animal) => sum + animal.prob, 0);
  const random = Math.random() * totalProb;

  let cumulativeProb = 0;

  for (let animal of animals) {
    // taking animal probability and adding it into the cumulative probability variable
    cumulativeProb += animal.prob;

    if (random < cumulativeProb) {
      return animal
    } else {
      continue
    }
  }

  //fallback: first animal in the array.
  return animals[0]
}

function playGame() {
  const result = getRandomAnimal();
  pastResultListElement = document.getElementById("past-results-list");

  if (selectedAnimalsList.includes(result.name.toLowerCase()) && selectedAnimalsList.length > 0) {
    pastResultListElement.innerText = "Congrats, you have won! The selected animal was: " + result.name
  } else if (!selectedAnimalsList.includes(result.name.toLowerCase()) && selectedAnimalsList.length > 0) {
    pastResultListElement.innerText = "Oops, you've lost! The selected animal was: " + result.name
  } else {
    pastResultListElement.innerText = "You have not guessed this round. The selected animal was: " + result.name
  }

  selectedAnimalsList = []
  selectedAnimalsListElement.innerText = ""
}