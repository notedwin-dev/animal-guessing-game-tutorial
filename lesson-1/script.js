let selectedAnimalsList = [];

function selectAnimal(animalName) {
  console.log("before pushing " + animalName + " into array:", selectedAnimalsList)
  selectedAnimalsList.push(animalName);
  console.log("after pushing " + animalName + " into array:", selectedAnimalsList)
}