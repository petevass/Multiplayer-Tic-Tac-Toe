class session {

    sessionId: string;
    board:letter[][] = [
        [letter.empty, letter.empty, letter.empty],
        [letter.empty, letter.empty, letter.empty],
        [letter.empty, letter.empty, letter.empty],
    ]
    constructor() {
        this.sessionId = crypto.randomUUID().toString();
    }

    makeMove(player:letter, row:number, col:number):number{
        if(this.board[row][col] != letter.empty){
            return -1;
        }

        this.board[row][col] = player;

        if(this.checkWin(player)){
            return 1;
        }

        return 0;
    }

    checkWin(player:letter):boolean{
        for(let x:number = 0; x<this.board.length; x++) {
            if(this.board[x][0] == player && this.board[x][1] == player && this.board[x][2]==player){
                return true;

            }
        }

        for(let x:number = 0; x<this.board[0].length; x++) {
            if(this.board[0][x] == player && this.board[1][x] == player && this.board[2][x]==player ){
                return true;

            }
        }

        if(this.board[0][0] == player && this.board[1][1] == player && this.board[2][2]==player){
            return true;
        }

        if(this.board[0][2] && this.board[1][1] == player && this.board[2][0]==player){
            return true;
        }
        return false;

    }

}

enum letter{
    x="X",
    y="Y",
    empty=""

}