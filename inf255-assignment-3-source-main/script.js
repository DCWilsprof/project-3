"use strict";

// AI disclosure: AI was used in the creation of most of this code and was used in the debugging process of this assignment. comments were made by Devin Wilson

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
 *   - Remove animals from the board.
 *   - Event delegation for Adopt, Return, and Remove buttons.
 *   - Shelter statistics showing species counts and average age.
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

    // Extra Credit #5: Add information so the event listener can identify the button.
    button.dataset.action = "toggle";
    button.dataset.id = animal.id;

    // Extra Credit #4: Create a Remove button for each animal.
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.dataset.action = "remove";
    removeButton.dataset.id = animal.id;

    // .addeventlistener waits for an event to happen so that it can give you what information you want. this one atatches to a button and waits for a click so it can give the animal ID.
    // Event delegation is used below, so individual buttons do not need their own click listeners.

    //these attatch the name, species,age, status, and buttons to the cards and then the cards to the animal list
    card.appendChild(name);
    card.appendChild(species);
    card.appendChild(age);
    card.appendChild(status);
    card.appendChild(button);
    card.appendChild(removeButton);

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
  updateStats();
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
// Extra Credit #4: Remove Animals
// ------------------------------------

function removeAnimal(animalId) {
  // Finds the animal that matches the ID.
  const animalIndex = animals.findIndex(function (animal) {
    return animal.id === animalId;
  });

  if (animalIndex === -1) {
    return;
  }

  animals.splice(animalIndex, 1);

  updateDisplay();
}

// ------------------------------------
// Extra Credit #5: Event Delegation
// ------------------------------------

// this event listener controlls the adopt, return, and remove buttons when there clicked
const animalList = document.querySelector("#animal-list");

animalList.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button || !animalList.contains(button)) {
    return;
  }

  // finds the animal id and the action from the button
  const animalId = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "toggle") {
    toggleAdoption(animalId);
  }

  if (action === "remove") {
    removeAnimal(animalId);
  }
});

// ------------------------------------
// Extra Credit #6: Shelter Statistics
// ------------------------------------

function updateStats() {
  const statsDisplay = document.querySelector("#stats-display");

  // .reduce Counts the number of each species
  const speciesCounts = animals.reduce(function (counts, animal) {
    counts[animal.species] = (counts[animal.species] || 0) + 1;
    return counts;
  }, {});

  // Function to find avalable animals
  const availableAnimals = animals.filter(function (animal) {
    return animal.adopted === false;
  });

  // .reduce helps to calculate the average age of the avalible animals
  const totalAge = availableAnimals.reduce(function (total, animal) {
    return total + animal.age;
  }, 0);

  let averageAge = "N/A";

  if (availableAnimals.length > 0) {
    averageAge = (totalAge / availableAnimals.length).toFixed(1);
  }

  // statusdisplay.textcontent displays the statistics of the animals inside the shelter
  statsDisplay.textContent =
    "Cats: " +
    (speciesCounts.cat || 0) +
    " | Dogs: " +
    (speciesCounts.dog || 0) +
    " | Rabbits: " +
    (speciesCounts.rabbit || 0) +
    " | Average age of available animals: " +
    averageAge;
}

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
updateDisplay();
