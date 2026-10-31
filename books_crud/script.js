const APU_URL = "https://6ae611a2877d34ccafc2a798.mockapi.io/books";
let books = [];


const btn1 = document.querySelector("#btn1");
const title = document.querySelector("#title");
const author = document.querySelector("#author");
const cate = document.querySelector("#cate");
const price = document.querySelector("#price");
const list = document.querySelector("#list");


let nextId = 4;
let editingId = null;

function makeList(className, text) {
    const span = document.createElement("span");
    span.className = className;
    span.textContent = text + " ";
    return span;
}

function render() {
    list.innerHTML = "";

    books.forEach(function (book) {
        const li = document.createElement("li");
        li.dataset.id = book.id;

        li.appendChild(makeList("id", book.id));
        li.appendChild(makeList("title", book.title));
        li.appendChild(makeList("author", book.author));
        li.appendChild(makeList("cate", book.category));
        li.appendChild(makeList("price", book.price));

        const editBtn = document.createElement("button");
        editBtn.className = "edit";
        editBtn.textContent = "수정";
        editBtn.addEventListener("click", function () {
            editItem(book.id);
        });

        const delBtn = document.createElement("button");
        delBtn.className = "del";
        delBtn.textContent = "삭제";
        delBtn.addEventListener("click", function () {
            delItem(book.id);
        });

        li.appendChild(editBtn);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}

btn1.addEventListener("click", function () {

    if (isNaN(Number(price.value))) {
        alert("가격은 숫자로 입력하세요.");
        price.focus();
        return false;
    }

    const p = Number(price.value);
    if (p < 100 || p > 1000000) {
        alert("가격은 100원 이상 1,000,000원 이하로 입력하세요.");
        price.focus();
        return false;
    }

    if (title.value === "" || author.value === "" ||
        cate.value === "" || price.value === "") {
        alert("모든 항목을 입력하세요");
        return;
    }
    if (isNaN(Number(price.value))) {
        alert("가격은 숫자로 입력하세요");
        return;
    }
    if (editingId === null) {
        books.push({
            id: nextId++,
            title: title.value,
            author: author.value,
            category: cate.value,
            price: Number(price.value)
        });

    } else {
        const book = books.find(function (b) { return b.id === editingId; });
        book.title = title.value;
        book.author = author.value;
        book.category = cate.value;
        book.price = Number(price.value);

        editingId = null;
        btn1.textContent = "확인";
    }

    title.value = author.value = cate.value = price.value = "";

    render();
});
function editItem(id) {
    const book = books.find(function (b) { return b.id === id; });

    title.value = book.title;
    author.value = book.author;
    cate.value = book.category;
    price.value = book.price;

    editingId = id;
    btn1.textContent = "저장";
}

function delItem(id) {
    const index = books.findIndex(function (b) { return b.id === id; });
    books.splice(index, 1);

    if (editingId === id) {
        editingId = null;
        btn1.textContent = "확인";
        title.value = author.value = cate.value = price.value = "";
    }
    render();
}

render();