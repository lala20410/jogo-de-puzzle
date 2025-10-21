input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (y < 4 && maze[y + 1][x] == 0) {
        y += 1
    }
    showPlayer()
})
input.onButtonPressed(Button.A, function () {
    if (x > 0 && maze[y][x - 1] == 0) {
        x += -1
    }
    showPlayer()
})
function showPlayer () {
    basic.clearScreen()
    for (let i = 0; i <= 4; i++) {
        for (let j = 0; j <= 4; j++) {
            if (maze[i][j] == 1) {
                // parede
                led.plotBrightness(j, i, 100)
            }
        }
    }
    led.plot(x, y)
}
input.onButtonPressed(Button.B, function () {
    if (x < 4 && maze[y][x + 1] == 0) {
        x += 1
    }
    showPlayer()
})
input.onPinPressed(TouchPin.P1, function () {
    if (y > 0 && maze[y - 1][x] == 0) {
        y += -1
    }
    showPlayer()
})
let x = 0
let y = 0
let maze: number[][] = []
let goalX = 4
let goalY = 4
maze = [
[
0,
1,
0,
0,
0
],
[
0,
1,
0,
1,
0
],
[
0,
0,
0,
1,
0
],
[
1,
1,
0,
1,
0
],
[
0,
0,
0,
0,
0
]
]
// Inicialização
showPlayer()
basic.forever(function () {
    if (x == goalX && y == goalY) {
        basic.showIcon(IconNames.Happy)
        basic.pause(2000)
        x = 0
        y = 0
        showPlayer()
    }
})
