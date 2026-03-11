let btn = document.querySelector("#btn")
let ul = btn.nextElementSibling
btn.addEventListener("click", () => {
  let li = document.createElement("li")
  let p = document.createElement("p")
  let span = document.createElement("span")

  p.textContent = "Salom"
  span.textContent = "X"

  li.appendChild(p)
  li.appendChild(span)
  ul.appendChild(li)
})

ul.addEventListener("click", (e) => {
  if(e.target.tagName === "SPAN") {
    e.target.parentElement.remove()
  }
})