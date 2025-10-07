let myLibrary = []
const contentDiv = document.querySelector('.content')
const addBtn = document.querySelector('#add-button')
const dialog = document.querySelector("dialog");
const addForm = document.querySelector('#add-form')
const cancelBtn = document.querySelector('#cancel-button')
const bookName = document.querySelector('#name')
const bookAuthor = document.querySelector('#author')
const bookPages = document.querySelector('#pages')
const spans = document.querySelectorAll('.error')

class Book {
    constructor(name, author, pages, read=false) {
        this.uid = crypto.randomUUID()
        this.name = name
        this.author = author
        this.pages = pages
        this.read = read
    }

    toggleReadStatus() {
        this.read = this.read ? false : true
    }
}

function addBookToLibrary(name, author, pages, read) {
    const book = new Book(name, author, pages, read)
    myLibrary.push(book)
}

function displayBooks() {
    if (myLibrary.length === 0) {
        contentDiv.textContent = "No books to display. Kindly add"
        return
    }
    let cards = ``
    for (let i = 0; i < myLibrary.length; i++) {
        let toCheck = myLibrary[i].read ? "checked" : ""
        cards += `<div id=${myLibrary[i].uid} class="card">
            <p>Book: ${myLibrary[i].name}</p>
            <p>Author: ${myLibrary[i].author}</p>
            <p>Pages: ${myLibrary[i].pages}</p>
            <label for="name">Read?</label>
            <input type="checkbox" name="read" class="read" ${toCheck}/>
            <span class="material-icons delete-button">delete</span>
        </div>`
    }
    contentDiv.innerHTML = cards
    resetCheckboxes()
    resetDeleteButtons()
}

function resetCheckboxes() {
    const readChkboxes = document.querySelectorAll('.read')
    readChkboxes.forEach((chkBox) => {
        chkBox.addEventListener('change', function(e) {
            const bookId = e.target.parentElement.id
            const bookIndex = myLibrary.findIndex(obj => obj.uid === bookId)
            myLibrary[bookIndex].toggleReadStatus()
        })
    })
}

function resetDeleteButtons() {
    const deleteBtns = document.querySelectorAll('.delete-button')
    deleteBtns.forEach((button) => {
        button.addEventListener('click', (e) => {
            const bookId = e.target.parentElement.id
            const remained = myLibrary.filter(obj => obj.uid !== bookId)
            myLibrary = remained
            displayBooks()
        })
    })
}

function showError() {
    if (bookName.validity.tooShort || bookName.validity.tooLong) {
        console.log('hi')
        const spanError = document.querySelector("#name + span.error");
        spanError.textContent = `Book name should be at least ${bookName.minLength} characters; you entered ${bookName.value.length} characters.`
    }

    if (bookAuthor.validity.tooShort || bookAuthor.validity.tooLong) {
        const spanError = document.querySelector("#author + span.error");
        spanError.textContent = `Book author should be at least ${bookAuthor.minLength} characters; you entered ${bookAuthor.value.length} characters.`
    }

    if (bookPages.validity.rangeUnderflow || bookPages.validity.rangeUnderflow) {
        const spanError = document.querySelector("#pages + span.error");
        spanError.textContent = `Book name should be at least ${bookPages.min} pages; you entered ${bookPages.value} pages.`
    }
}

addBtn.addEventListener('click', () => {
    dialog.showModal();
})

cancelBtn.addEventListener('click', (e) => {
    e.preventDefault()
    dialog.close()
})

addForm.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!bookName.validity.valid || !bookAuthor.validity.valid || !bookPages.validity.valid) {
        showError()
        return
    } else {
        spans.forEach(span => span.textContent = "")
    }
    const formData = new FormData(addForm)
    const name = formData.get("name")
    const author = formData.get("author")
    const pages = formData.get("pages")
    const read = formData.get("read") === "on" ? true : false

    addBookToLibrary(name, author, pages, read)
    addForm.reset()
    dialog.close()
    displayBooks()
})

displayBooks()