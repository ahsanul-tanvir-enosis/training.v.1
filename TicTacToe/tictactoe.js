// 1. html design
//     1.1 current player div
//     1.2 9 divs
//     1.3 winner div
// 2. css design
// 3. js implement
//     3.1 onload implement
//         3.1.1 get all divs
//         3.1.2 set values in these divs
//     3.2 event implement
//         3.2.1 first player implement
//         3.2.2 second player implement
//     3.3 show winner

let getWinner = [
    [1,2,3],
    [4,5,6],
    [7,8,9],
    [1,4,7],
    [2,5,8],
    [3,6,9],
    [1,5,9],
    [3,5,7]
];

let winnerId = '';
let currentPlayerTurn = 'player_1';

// function preventEventsAll(){
//     for(let i=1; i<=9; i++){
//         document.getElementById(`${i}`).addEventListener('click', function(event){
//             //console.log(event);
//             console.log(event.value, event.target.value, event.id, i);
//             this.style.pointerEvents = 'none';
//             if(this.innerHTML != 'X' && this.innerHTML != 'O') this.innerHTML = 'F';
//         });
//     }
// }

function handleEveryTurn(i){
    // event.preventDefault();
    document.getElementById(`${i}`).addEventListener('click', function(event){
        // console.log(event);
        // console.log(event.value, event.target.value, event.id, i);
        let currentPlayer = document.getElementById('currentPlayer');
        // console.log(currentPlayerTurn, winnerId);
        if(winnerId != ''){
            return;
        }
        if(currentPlayerTurn == 'player_1'){
            this.innerHTML = 'X';
            currentPlayerTurn = 'player_2';
            currentPlayer.innerHTML = 'Turn of second player';
        }else{
            this.innerHTML = 'O';
            currentPlayerTurn = 'player_1';
            currentPlayer.innerHTML = 'Turn of first player';
        }
        this.style.pointerEvents = 'none';
        // this.style.width = '100px';
        // this.style.height = '100px';
        for(let j=0; j<8; j++){
            let countFirstPlayer = 0, countSecondPlayer = 0;
            for(let k=0; k<3; k++){
                if(document.getElementById(`${getWinner[j][k]}`).innerHTML=='X') countFirstPlayer++;
                else if(document.getElementById(`${getWinner[j][k]}`).innerHTML=='O') countSecondPlayer++;
            }
            if(countSecondPlayer === 3 || countFirstPlayer === 3){
                //console.log('Winner found', countFirstPlayer, countSecondPlayer);
                let winner = document.getElementById('winner');
                winner.innerHTML = (countFirstPlayer == 3 ? 'First' : 'Second') + ' Player Won The Game';
                winner.style.margin = '10px';
                winnerId = (countFirstPlayer == 3 ? 'player_1' : 'player_2');
                //preventEventsAll();
                for(let k=1; k<=9; k++){
                    document.getElementById(`${k}`).addEventListener('click', function(event){
                        //console.log(event);
                        //console.log(event.value, event.target.value, event.id, k);
                        this.style.pointerEvents = 'none';
                        if(this.innerHTML != 'X' && this.innerHTML != 'O') this.innerHTML = '';
                    });
                }
                return;
            }
        }
    });
    
}

window.onload = function () {
    console.log("Window begin");
    let tictactoeTable = document.getElementById('tictactoeTable');
    let numberOfRow = 3, numberOfcol = 3, idOfEachSquare = 1;

    // tictactoeTable.classList.add('text-center');
    // tictactoeTable.style.marginLeft = '200px';
    // tictactoeTable.style.marginRight = '200px';

    for(let i=1; i<=numberOfRow; i++){
        let eachRow = document.createElement('tr');
        for(let j=1; j<=numberOfcol; j++){
            let eachSquare = document.createElement('td');
            // eachSquare.innerHTML = 'x';
            eachSquare.setAttribute('id', ''+idOfEachSquare);
            idOfEachSquare++;
            // eachSquare.id = `${idOfEachSquare++}`;
            // eachSquare.classList.add('text-center');
            eachSquare.style.border = '1px solid white';
            eachRow.append(eachSquare);
            // console.log(eachSquare);
        }
        // eachRow.classList.add('text-center');
        tictactoeTable.append(eachRow);
    }

    let currentPlayer = document.getElementById('currentPlayer');
    currentPlayer.innerHTML = 'Turn of first player';
    currentPlayer.style.margin = '10px';
    // currentPlayer.classList.add = 'text-center';
    // currentPlayerTurn = 1;
    // console.log(tictactoeTable);

    // if(winnerId>0) return;
    for(let i=1; i<=9; i++){
        if(winnerId === ''){
            // console.log(i);
            handleEveryTurn(i);
        } 
        // console.log(i, winnerId);
        // if(winnerId>0) return;
    }
    console.log('Window End');
};