    
//TASK 1 - Array containing card symbols
let cards = ['🍉', '🍉', '🥭', '🥭', '🫐', '🫐', '🍓', '🍓'];
let flippedCards = [];                                              //zum tracken der flippedcards
let canFlip = true;                                                 //verhindert klicks während timeout
let matchedPairs = 0;                                               //task 4 track matched pairs 

const resetButton = document.createElement('button');
resetButton.id = 'resetButton';
resetButton.className = 'btn btn-primary mt-3';
resetButton.textContent = 'New Game!';            
resetButton.addEventListener('click', resetGame);

const messageContainer = document.createElement('div');
messageContainer.id = 'message';

document.querySelector('.container').appendChild(messageContainer);
document.querySelector('.container').appendChild(resetButton);

function shuffle(array) {
        array.sort(() => Math.random() - 0.5);
}

shuffle(cards);

// TASK 2 shuffling and renderng the cards
const gameBoard = document.getElementById('game-board');            //get gameboard

function renderBoard(){
    gameBoard.innerHTML = '';                                           //clear any existing cards

    cards.forEach(symbol => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        card.textContent = '?';                                         //zeigt das ? zu Beginn
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

renderBoard();


//TASK 3 track flipped cards using an array
function flipCard(event){
    const card = event.target;

    if (!canFlip || card.textContent !== '?' || card.classList.contains('matched')){
        return;
    }

    card.classList.add('flipped');
    card.textContent = card.dataset.symbol;

    flippedCards.push(card);

    if(flippedCards.length === 2){
        checkForMatch();
    }
}

//TASK 3
function checkForMatch() {
    const [card1, card2] = flippedCards;

    canFlip = false;

    if (card1.dataset.symbol === card2.dataset.symbol){
        card1.classList.add('matched');
        card2.classList.add('matched'); 
        card1.classList.remove('flipped');
        card2.classList.remove('flipped'); 
        
        flippedCards = [];                                              //reset arra for match

        matchedPairs++;

        if(matchedPairs === 4){                     //alle paare spotted?
            messageContainer.textContent = "🎉Congratulations, you won!🎉";
        }

        canFlip = true;                                     //erlaubts wieder zu flippen


    } else {
        setTimeout(() => {
        card1.textContent = '?';                    //flip them back after delay
        card2.textContent = '?';
        card1.classList.remove('flipped');
        card2.classList.remove('flipped'); 
        
        flippedCards = [];                                              
        canFlip = true;  
        }, 1000);
    }
}

function resetGame(){
    shuffle(cards);
    renderBoard();
    flippedCards = [];          //alle variablen zurücksetzen
    canFlip = true;     
    matchedPairs = 0;
    messageContainer.textContent = '';
}

//function checkGameComplete brauch ich nicht --> ich prüf schon direkt in checkForMatch