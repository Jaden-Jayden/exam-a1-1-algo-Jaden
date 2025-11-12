function rankUpElo(level, isWin) {
	level = 10;

	return level - 2.5;
}
function rankUpElo2(level, isWin){
    isWin = 0.5

    return isWin + 0.1
}


console.log(rankUpElo(10, false)); // 7.5
console.log(rankUpElo2(5, true)); // 0.6
