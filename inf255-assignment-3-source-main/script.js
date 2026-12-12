"use strict";

/*
 * Animal Adoption Board
 *
 * Complete the five TODO sections below, in order.
 *
 * The TODOs depend on each other, so some of them can't be fully tested
 * until a later TODO is complete. Each TODO has a note that tells you
 * what to expect when you test it.
 *
 * EXTRA CREDIT: If you build any extra credit features, list them here
 * (see README.md). Features that are not listed here will not be graded.
 *
 *   -
 *   -
 */

// ------------------------------------
// Animal Data
// ------------------------------------

const animals = [
  { id: 1, name: "Luna", species: "cat", age: 3, adopted: false },
  { id: 2, name: "Biscuit", species: "dog", age: 7, adopted: true },
  { id: 3, name: "Pepper", species: "cat", age: 1, adopted: true },
  { id: 4, name: "Moose", species: "dog", age: 5, adopted: false },
  { id: 5, name: "Charly", species: "dog", age: 4, adopted: false },
  { id: 6, name: "Bill", species: "cat", age: 0.5, adopted: true },
  { id: 7, name: "Chompers", species: "rabbit", age: 0.5, adopted: false },
  { id: 8, name: "Beowulf", species: "dog", age: 7, adopted: true },
];

// What the user currently wants to see. The page controls change these.
let activeFilter = "all";
let activeSort = "default";

// ------------------------------------
// Display Animals
// ------------------------------------

function displayAnimals(animalArray) {
  const animalList = document.querySelector("#animal-list");
  animalList.innerHTML = "";

  if (animalArray.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "There are no animals to show.";
    emptyMessage.classList.add("empty-message");
    animalList.appendChild(emptyMessage);
    return;
  }

  /*
   * TODO #1: Display the animal cards.
   */

  animalArray.forEach(function (animal) {
    //creates animal cards
    const card = document.createElement("div");
    card.classList.add("animal-card");

    if (animal.adopted) {
      card.classList.add("adopted");
    }
    // section for animal name,species,age, and avalability
    const name = document.createElement("h3");
    name.textContent = animal.name;
    //.textcontent creates what information will be inside of the card. this one adds the species part
    const species = document.createElement("p");
    species.textContent = "Species: " + animal.species;

    const age = document.createElement("p");
    age.textContent = "Age: " + animal.age;
    // button to adopt .create element makes what will be in side of card. .createelement("button") will make a button
    const status = document.createElement("p");
    status.textContent = animal.adopted ? "Adopted" : "Available";
    // button to return
    const button = document.createElement("button");
    button.textContent = animal.adopted ? "Return" : "Adopt";

    // .addeventlistener waits for an event to happen so that it can give you what information you want. this one atatches to a button and waits for a click so it can give the animal ID.
    button.addEventListener("click", function () {
      toggleAdoption(animal.id);
    });
    //these attatch the name, species,age, status, and buttons to the cards and then the cards to the animal list
    card.appendChild(name);
    card.appendChild(species);
    card.appendChild(age);
    card.appendChild(status);
    card.appendChild(button);

    animalList.appendChild(card);
  });
}

// ------------------------------------
// Adopt or Return an Animal
// ------------------------------------

function toggleAdoption(animalId) {
  /*
   * TODO #2: Toggle the animal's adoption status.
   */

  //this sets up the adopt and return function for the cards when the animal is adopted the display changes.
  const animal = animals.find(function (animal) {
    return animal.id === animalId;
  });
  // allows functunality for adopt buttons
  if (!animal) {
    return;
  }

  animal.adopted = !animal.adopted;

  updateDisplay();
}
// ------------------------------------
// Filter, Sort, and Update
// ------------------------------------

function updateDisplay() {
  /*
   * TODO #3: Prepare the animals the user wants to see.
   *
   * 1. Begin with a copy of the animals array (use slice()).
   * 2. If activeFilter is "available", use filter() to keep animals
   *    whose adopted value is false.
   * 3. If activeFilter is "adopted", use filter() to keep animals
   *    whose adopted value is true.
   * 4. If activeSort is "name", sort the result alphabetically by name.
   * 5. If activeSort is "age", sort the result from youngest to oldest.
   * 6. Pass the finished array to displayAnimals().
   * 7. Call updateCount().
   *
   * Required comment: explain in your own words why you sort a copy
   * instead of sorting the animals array itself.
   *
   * Note: When this TODO is complete, the Adopt and Return buttons will
   * work. The filter buttons and sort menu won't do anything until TODO #5
   * is complete, because nothing changes activeFilter or activeSort yet.
   */
  // .slice creates a copy of the animal array
  let filteredAnimals = animals.slice();
  // the function that defines filtered animals sorting them by avalability not leting you see animals that are adopted.
  if (activeFilter === "available") {
    filteredAnimals = filteredAnimals.filter(function (animal) {
      return animal.adopted === false;
    });
  }
  // the function that defines filteredanimals sorting them by if they are adopted not letting you see ones that are avalable.
  if (activeFilter === "adopted") {
    filteredAnimals = filteredAnimals.filter(function (animal) {
      return animal.adopted === true;
    });
  }

  if (activeSort === "name") {
    filteredAnimals.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  }

  if (activeSort === "age") {
    filteredAnimals.sort(function (a, b) {
      return a.age - b.age;
    });
  }

  // a copy is sorted so that it dosnt affect the original animals array

  displayAnimals(filteredAnimals);
  updateCount();
}

// ------------------------------------
// Available Count
// ------------------------------------

function updateCount() {
  /*
   * TODO #4: Show how many animals are still available.
   */

  // connects html file. avalableanimals uses . filter to filter adopted and avalable with true or false
  const countParagraph = document.querySelector("#animal-count");

  const availableAnimals = animals.filter(function (animal) {
    return animal.adopted === false;
  });

  countParagraph.textContent =
    availableAnimals.length +
    " of " +
    animals.length +
    " animals are available for adoption.";
}
//.length counts amount of false(adopted)
// ------------------------------------
// Page Controls
// ------------------------------------

const allButton = document.querySelector("#show-all");
const availableButton = document.querySelector("#show-available");
const adoptedButton = document.querySelector("#show-adopted");
const sortSelect = document.querySelector("#sort-animals");

/*
 * TODO #5: Connect the controls to updateDisplay().
 */

// adds event listeners to all buttons making them functional. when click is heard it will callback to the other functions that were written to activate the button.
allButton.addEventListener("click", function () {
  activeFilter = "all";
  updateDisplay();
});

availableButton.addEventListener("click", function () {
  activeFilter = "available";
  updateDisplay();
});

adoptedButton.addEventListener("click", function () {
  activeFilter = "adopted";
  updateDisplay();
});

sortSelect.addEventListener("change", function () {
  activeSort = sortSelect.value;
  updateDisplay();
});
// Display the original list and the count when the page first opens.
displayAnimals(animals);
updateCount();
