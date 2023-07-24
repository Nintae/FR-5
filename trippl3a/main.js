document.addEventListener('DOMContentLoaded', () => {
    const body = document.body
    // console.log(body)

    // for (const node of body.childNodes) {
    //     console.log(node)
    // }
    const firstChild = body.firstChild
    const lastChild = body.lastChild 
    const mainParagraph = document.getElementById('mainParagraph')

    console.log(firstChild.nextSibling.textContent)
    console.log(lastChild.parentElement)
    console.log(mainParagraph.textContent)
    console.log(document.querySelector('p'))
})