/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: XXX
 * Created on: Sep 2020
 * This program ...
*/

//set up
basic.clearScreen()
basic.showIcon(IconNames.Happy)

//move
input.onButtonPressed(Button.A, function () {
    robotbit.StpCarMove(0, 48)
})

