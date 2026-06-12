/* Copyright (c) 2026 MTHS All rights reserved
 *
 * Created by: Junyoung
 * Created on: June 12 
 * This program open the jaw and close the jaw 
*/

//set up
basic.clearScreen()
basic.showIcon(IconNames.Happy)

//move
input.onButtonPressed(Button.A, function () {
    robotbit.StpCarMove(0, 48)
})

