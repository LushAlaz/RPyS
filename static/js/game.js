function convertOptionToString(option) {
    switch (option) {
        case 0:
            return "rock"
            break;
        case 1:
            return "paper"
            break;
        case 2:
            return "scissors"
            break;
        default:
            return "Unknown"
            break;
    }
}
function pickRandomAndCompare(playerOption, computerOption) {
    // theres prolly a better way to do this
    // but i dont care enough for now
    switch (playerOption) {
        case 0:
            switch (computerOption) {
                case 0:
                    return -1
                case 1:
                    return 0
                case 2:
                    return 1
                default:
                    return null
            }
            break;
        case 1:
            switch (computerOption) {
                case 0:
                    return 1
                case 1:
                    return -1
                case 2:
                    return 0
                default:
                    return null
            }
            break;
        case 2:
            switch (computerOption) {
                case 0:
                    return 0
                case 1:
                    return 1
                case 2:
                    return -1
                default:
                    return null
            }
            break;
        default:
            return -Infinity
            break;
    }
}
async function sendGameAndGetResult(p1) {
    let response = await fetch("/game", { method: "POST", body: p1 })
    if (!response.ok) {
        statusFlash.style.color = "red"
        statusFlash.innerText = await response.text()
        return
    }

    let res = await response.text()
    return res
    
}
async function onButtonClick(playerOption) {
    let result = await sendGameAndGetResult(playerOption).then((res) => +res)
    if (result > 0) {
        // we won!!!!!!! woo
        let computerOption = ((playerOption - 1) % 3)
        statusFlash.style.color = "black"
        statusFlash.innerText = `${convertOptionToString(playerOption)} beats ${convertOptionToString(computerOption)}, you win!\n You now have ${result} wins.`
    }
    else if (result == -1) {
        let computerOption = ((playerOption + 1) % 3)
        statusFlash.style.color = "black"
        statusFlash.innerText = `${convertOptionToString(computerOption)} beats ${convertOptionToString(playerOption)}, you lose.`
    }
    else {
        statusFlash.style.color = "black"
        statusFlash.innerText = `You both picked ${convertOptionToString(playerOption)}, game tied!`
    }
}

const rockButton = document.getElementById("rock")
const paperButton = document.getElementById("paper")
const scissorsButton = document.getElementById("scissors")

const statusFlash = document.getElementById("flash")

rockButton.addEventListener("click", () => onButtonClick(0))
paperButton.addEventListener("click", () => onButtonClick(1))
scissorsButton.addEventListener("click", () => onButtonClick(2))