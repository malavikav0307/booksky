var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton = document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click", function () {

    bookform.reset()

    popupoverlay.style.display = "block"
    popupbox.style.display = "block"
})

var cancelpopup = document.getElementById("cancel-popup")

cancelpopup.addEventListener("click", function (event) {
    event.preventDefault()

    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
})

var container = document.querySelector(".row")
var addbook = document.getElementById("add-book")
var booktitleinput = document.getElementById("book-title-input")
var bookauthorinput = document.getElementById("book-author-input")
var bookdescriptioninput = document.getElementById("book-description-input")
var bookform = document.getElementById("book-form")

addbook.addEventListener("click", function (event) {

    event.preventDefault()

    // Bootstrap column
    var col = document.createElement("div")
    col.setAttribute("class", "col-12 col-sm-6 col-md-4 col-lg-3 mb-4")

    // Book card
    var div = document.createElement("div")
    div.setAttribute("class", "book-container")

    div.innerHTML = `
        <h2>${booktitleinput.value}</h2>
        <h5>${bookauthorinput.value}</h5>
        <p>${bookdescriptioninput.value}</p>
        <button onclick="deletebook(event)">Delete</button>
    `

    col.appendChild(div)
    container.appendChild(col)

    popupbox.style.display = "none"
    popupoverlay.style.display = "none"

    bookform.reset()
})

function deletebook(event) {
    event.target.closest(".col-12").remove()
}