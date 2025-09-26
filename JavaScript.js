const cardArray = [
    { name: 'red' , img: 'icons/red.png' },
    { name: 'blue', img: 'icons/blue.png'},
    { name: 'yellow' , img: 'icons/yellow.png'},
    { name: 'green' , img: 'icons/green.png'},
    { name: 'purple' , img: 'icons/purple.png'},
    { name: 'orange' , img: 'icons/orange.png'},
    { name: 'pink' , img: 'icons/pink.png' },
    { name: 'cyan' , img: 'icons/cyan.png'},

];
const dellay = 1200
let firstguess = ''
let secondguess = ''
let count = 0
let previousTarget = null

const game = document.querySelector( '.game' )
const gameGrid = shuffleArray(cardsArray.concat(cardsArray))

function shuffleArray(array) {
    return array.sort(() => 0.5 - Math.random())
}

function CreateCard(item) {
    const card = document.createElement('div')
    card.classList.add('card')
    card.dataset.name = item.name

    const front = document.createElement('div')
    front.classList.add('front')

    const back = document.createElement('div')
    back.classList.add('back')
    back.style.backgroundImage = `url(${item.img})`

    game.appendChild(card)
    card.appendChild(front)
    card.appendChild(back)

    card.addEventListener('click', flipCard)
}

function flipCard(event) {
    const clicked = event.target
    if (clicked !== previousTarget && count < 2 && !clicked.parentNode.classList.contains('selected')) {
        count++
        if (count === 1) {
            firstguess = clicked.parentNode.dataset.name
            console.log(firstguess)
            clicked.parentNode.classList.add('selected')
        } else {
            secondguess = clicked.parentNode.dataset.name
            console.log(secondguess)
            clicked.parentNode.classList.add('selected')
        }
        if (firstguess && secondguess) {
            if (firstguess === secondguess) {
                setTimeout(match, dellay)
                setTimeout(resetGuesses, dellay)
            } else {
                setTimeout(resetGuesses, dellay)
                setTimeout(unflip, dellay)
            }
        }
        previousTarget = clicked
    }
}

function match() {
    const selected = document.querySelectorAll('.selected')
    selected.forEach(card => card.classList.add('match'))
}

function unflip() {
    const selected = document.querySelectorAll('.selected')
    selected.forEach(card => card.classList.remove('selected'))
}

function resetGuesses() {
    firstguess = ''
    secondguess = ''
    count = 0
    previousTarget = null
}

gameGrid.forEach(item => CreateCard(item))