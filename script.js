// script.js

let butto = document.querySelector("#btn-id")
let text = document.querySelector("#text-area")

// eventListener "click" on button
butto.addEventListener("click", () => {
    let valueinput = text.value

    let blobdtMIME =
        new Blob([valueinput], { type: "text/plain" })
    let url = URL.createObjectURL(blobdtMIME)
    let anele = document.createElement("a")
    anele.setAttribute("download", "My minecraft book");
    anele.href = url;
    anele.click();
    console.log(blobdtMIME)


})

       window.onload = function() {
        if (sessionStorage.getItem("autosave"))
            text.value = sessionStorage.getItem("autosave");
    }

    text.addEventListener("keyup", function() {
        sessionStorage.setItem("autosave", text.value);
    })


let size1 = document.querySelector("#btn-size-1")
let size2 = document.querySelector("#btn-size-2")
let size3 = document.querySelector("#btn-size-3")


size1.addEventListener("click", () => {
    text.classList.add("size1");
    text.classList.remove("size2");
    text.classList.remove("size3");

     console.log("the size is 1")

})

size2.addEventListener("click", () => {
    text.classList.add("size2");
    text.classList.remove("size1");
    text.classList.remove("size3");

    console.log("the size is 2")

})

size3.addEventListener("click", () => {
    text.classList.add("size3");
    text.classList.remove("size1");
     text.classList.remove("size2");

    console.log("the size is 3")

})




