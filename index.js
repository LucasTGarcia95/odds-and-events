let bank = [];
let odd = [];
let even = [];

function addNumber(n) {
  bank.push(n);
  render();
}

function sortOne() {
  if (bank.length === 0) return;

  const num = bank.shift();
  if (num % 2 === 0) {
    even.push(num);
  } else {
    odd.push(num);
  }

  render();
}

function sortAll() {
  while (bank.length > 0) {
    sortOne(); // reuses logic
  }
}

function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Enter a number:
      <input name="num" type="number" required />
    </label>
    <button>Add number</button>
  `;

  $form.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = Number($form.num.value);
    addNumber(n);
    $form.reset();
  });

  return $form;
}

function NumberList(title, numbers) {
  const $section = document.createElement("section");
  $section.innerHTML = `<h2>${title}</h2>`;

  const $ul = document.createElement("ul");
  numbers.forEach((n) => {
    const $li = document.createElement("li");
    $li.textContent = n;
    $ul.appendChild($li);
  });

  $section.appendChild($ul);
  return $section;
}

function SortButtons() {
  const $div = document.createElement("div");

  const $one = document.createElement("button");
  $one.textContent = "Sort 1";
  $one.addEventListener("click", sortOne);

  const $all = document.createElement("button");
  $all.textContent = "Sort All";
  $all.addEventListener("click", sortAll);

  $div.append($one, $all);
  return $div;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Number Sorter</h1>
  `;

  $app.append(
    NumberForm(),
    SortButtons(),
    NumberList("Number Bank", bank),
    NumberList("Odd Numbers", odd),
    NumberList("Even Numbers", even),
  );
}

render();
