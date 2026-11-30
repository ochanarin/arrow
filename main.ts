namespace SpriteKind {
    export const Bow = SpriteKind.create()
    export const Arrow = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . f . . . . . . . 1 . . . . . . 
        f f f . . . . . . 1 1 . . . . . 
        f f f e e e e e e 1 1 1 . . . . 
        f f f . . . . . . 1 1 . . . . . 
        . f . . . . . . . 1 . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, Arrow, 100, 0)
    fired = true
})
let projectile: Sprite = null
let Arrow: Sprite = null
let fired = false
fired = false
let Archer = sprites.create(img`
    ....................
    ....................
    ....eeee............
    ....2eee............
    ....efff............
    ...7777777..........
    ..777777777.........
    ..777777777.........
    ..777777777.........
    ..777777777.........
    ..777777777.........
    ..777777777.........
    ...7e7.7e7..........
    ....ee.ee...........
    ....ee.ee...........
    ....ee.ee...........
    ..eeee.eeee.........
    ..eeee.eeee.........
    .ffe.....eff........
    ffee.....eeff.......
    `, SpriteKind.Player)
controller.moveSprite(Archer)
scene.cameraFollowSprite(Arrow)
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`level2`)
let Bow = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . e . . . . . . . 
    . . . . . . . 1 . e . . . . . . 
    . . . . . . . 1 . . e . . . . . 
    . . . . . . . 1 . . e . . . . . 
    . . . . . . . 1 . . . e . . . . 
    . . . . . . . 1 . . . e . . . . 
    . . . . . . . 1 . . . e . . . . 
    . . . . . . . 1 . . . e . . . . 
    . . . . . . . 1 . . e . . . . . 
    . . . . . . . 1 . . e . . . . . 
    . . . . . . . 1 . e . . . . . . 
    . . . . . . . . e . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Bow)
Arrow = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . f . . . . . . . 1 . . . . . . 
    f f f . . . . . . 1 1 . . . . . 
    f f f e e e e e e 1 1 1 . . . . 
    f f f . . . . . . 1 1 . . . . . 
    . f . . . . . . . 1 . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Arrow)
Archer.setPosition(15, 450)
Archer.vy = 150
game.onUpdate(function () {
    Bow.setPosition(Archer.x + 6, Archer.y)
    Arrow.setPosition(Archer.x + 6, Archer.y)
    if (fired) {
        if (controller.up.isPressed()) {
        	
        }
    }
})
