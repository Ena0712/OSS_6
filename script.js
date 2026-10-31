const API_URL = "https://6ae611a2877d34ccafc2a798.mockapi.io/books";



const btn1 = document.querySelector("#btn1");
const btnCancel = document.querySelector("#btnCancel");
const title = document.querySelector("#title");
const author = document.querySelector("#author");
const cate = document.querySelector("#cate");
const price = document.querySelector("#price");
const search = document.querySelector("#search");
const message = document.querySelector("#message");
const list = document.querySelector("#list");

let books = [];
let editingId = null;

function showMessage(text, type) {
    message.textContent = text;
    message.className = type || "";
}

//GET
async function loadBooks() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    books = await response.json();
    render();
}

//POST
async function addBook(book) {
    const response = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(book) });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    await loadBooks();
}

//update
async function updateBook(id, updatedData) {
    const response = await fetch('${API_URL}/${id}', { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updatedData) });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    await loadBooks();
}

//delete
async function deleteBook(id) {
    const response = await fetch('${API_URL}/${id}', { method: "DELETE" });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    await loadBooks();
}

function makeList(className, text) {
    const span = document.createElement("span");
    span.className = className;
    span.textContent = text + " ";
    return span;
}

function render() {
    list.innerHTML = "";

    const keyword = search.value.trim().toLowerCase();
    const filtered = books.filter(function (book) {
        return String(book.title).toLowerCase().includes(keyword) || String(book.author).toLowerCase().includes(keyword);
    });

    if (filtered.length === 0) {
        const li = document.createElement("li");
        li.textContent = keyword ? "검색 결과가 없습니다." : "등록된 도서가 없습니다.";
        list.appendChild(li);
        return;
    }

    filtered.forEach(function (book) {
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

function validate() {
    if (title.value.trim() === "" || author.value.trim() === "" || cate.value.trim() === "" || price.value.trim() === "") {
        return "모든 항목을 입력하세요.";
    }

    if (title.value.trim().length > 50) {
        return "제목은 50자 이하로 입력해주세요.";
    }
    if (author.value.trim().length > 20) {
        return "저자는 20자 이하로 입력해주세요.";
    }
    return "";
}

function resetForm() {
    title.value = author.value = cate.value = price.value = "";
    editingId = null;
    btn1.textContent = "Add";
    btnCancel = true;
}



btn1.addEventListener("click", async function () {
    const errorText = validate();
    if (errorText) {
        showMessage(errorText, "error");
        return;
    }

    const book = {
        title: title.value.trim(),
        author: author.value.trim(),
        category: cate.value.trim(),
        price: Number(price.value)
    };

    btn1.disabled = true;

    try {
        if (editingId === null) {
            await addBook(book);
            showMessage("도서를 등록했습니다.", "success");
        }
        else {
            await updateBook(editingId, book);
            showMessage("도서를 수정했습니다.", "success");
        }
        resetForm();
    }
    catch (error) {
        showMessage(`요청에 실패하였습니다. (${error.message})`, "error");
    }
    finally {
        btn1.disabled = false;
    }
});

btnCancel.addEventListener("click", function () {
    resetForm();
    showMessage("", "");
});

search.addEventListener("input", render);

function editItem(id) {
    const book = books.find(function (b) { return b.id === id; });

    title.value = book.title;
    author.value = book.author;
    cate.value = book.category;
    price.value = book.price;

    editingId = id;
    btn1.textContent = "저장";
    btnCancel.hidden = false;
    showMessage("", "");
}

async function delItem(id)
{
    if(!confirm("정말 삭제할까요?"))
    {
        return;
    }
    try{
        await deleteBook(id);

        if(editingId===id)
        {
            resetForm();
        }
        showMessage("도서를 삭제했습니다.","success");
    }
    catch(error){
        showMessage(`삭제에 실패했습니다. (${error.message})`, "error");
    }
}

async function init()
{
    try{
        await loadBooks();
    }
    catch(error)
    {
        showMessage(`목록을 불러오지 못했습니다. (${error.message})`, "error");
    }
}
init();