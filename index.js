const items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];
const errorElement = document.querySelector(".to-do__error");
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	const savedTasks = localStorage.getItem("tasks");

	if (savedTasks) {
		return JSON.parse(savedTasks);
	}

	return items;
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		saveTasks(getTasksFromDOM());
	});

	duplicateButton.addEventListener("click", () => {
		const duplicateItem = createItem(textElement.textContent);
		listElement.prepend(duplicateItem);
		saveTasks(getTasksFromDOM());
	});

	editButton.addEventListener("click", () => {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");
		saveTasks(getTasksFromDOM());
	});

	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach((itemNameElement) => {
		tasks.push(itemNameElement.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

const tasks = loadTasks();

tasks.forEach((task) => {
	listElement.append(createItem(task));
});

formElement.addEventListener("submit", (evt) => {
	evt.preventDefault();

	const taskText = inputElement.value.trim();

	if (taskText === "") {
		errorElement.textContent = "Нельзя добавить пустую задачу или задачу из одних пробелов";
		formElement.reset();
		return;
	}

	errorElement.textContent = "";

	const newItem = createItem(taskText);
	listElement.prepend(newItem);
	saveTasks(getTasksFromDOM());

	formElement.reset();
});

inputElement.addEventListener("input", () => {
	errorElement.textContent = "";
});
