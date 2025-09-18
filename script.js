const box = document.querySelector('.box')
async function getProducts() {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/comments')
        let products = await res.json()

        products.forEach(product => {
            let card = document.createElement('div'),
                h2 = document.createElement('h2'),
                a = document.createElement('a'),
                p = document.createElement('p')
            card.classList.add('card')
            h2.innerHTML = product.name
            p.innerHTML = product.body
            a.setAttribute('href', product.email)
            a.innerHTML= product.email
            card.append(h2, a, p)
            box.appendChild(card)
        })
    } catch {

    }
}
getProducts()