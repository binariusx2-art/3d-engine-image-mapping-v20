// Generated from a Blocks file. Edit the .blocks file instead.
//% color="#0fbc11"
namespace customBlocks_3D {
let cameraRadius = 0
let PlayerRadius = 0
let cameraFovDegrees = 0
let cameraFocalLength = 0
let Screen: Image = null
let drawingindex: number[] = []
let faceIndex = 0
let DrawPunktX: number[] = []
let DrawPunktY: number[] = []
let quadInvalid = false
let quadMaxX = 0
let quadMinX = 0
let quadMaxY = 0
let quadMinY = 0
let TextureList: number[] = []
let Texture: Image = null
let pointIndex = 0
let PunktX: number[] = []
let PunktY: number[] = []
let PunktZ: number[] = []
let RenderDistance = 0
let cameradistance = 0
let nearest = 0
let sum = 0
let i = 0
let relativeX = 0
let cameraPositionX = 0
let relativeY = 0
let cameraPositionY = 0
let relativeZ = 0
let cameraPositionZ = 0
let horizontalDepth = 0
let cameraForwardX = 0
let cameraForwardZ = 0
let pitchCos = 0
let pitchSin = 0
let TypeList: string[] = []
let normalX = 0
let normalY = 0
let normalZ = 0
let Länge = 0
let Normal: number[] = []
let Q: number[] = []
let PlayerX = 0
let PlayerY = 0
let PlayerZ = 0
let distance = 0
let insertIndex = 0
let distancedrawlist: number[] = []
let point1CameraX = 0
let cameraRightX = 0
let cameraRightZ = 0
let horizontalDepth2 = 0
let point1CameraY = 0
let point1Depth = 0
let nearClip = 0
let point1ScreenX = 0
let point1ScreenY = 0
let point1PerspectiveScale = 0
let cameraHeight = 0
let point1Visible = 0
let point2WorldZ = 0
let point2WorldX = 0
let point1WorldX = 0
let cameraPitch = 0
let cameraYaw = 0
//% block="cameradistance2 %num"
export function cameradistance2 (num: number) {
    cameraRadius = num
}
//% block="Playerradius %num"
export function Playerradius (num: number) {
    PlayerRadius = num
}
//% block="FOV %num"
export function FOV (num: number) {
    cameraFovDegrees = num
    cameraFocalLength = 80 / Math.tan(cameraFovDegrees * Math.PI / 360)
}
//% block="Draw"
export function Draw () {
    if (true) {
        Screen = image.create(160, 120)
        Screen.fill(15)
        for (let order = 0; order <= drawingindex.length - 1; order++) {
            faceIndex = drawingindex[order]
            DrawPunktX = []
            DrawPunktY = []
            quadInvalid = false
            quadMaxX = -999999
            quadMinX = 999999
            quadMaxY = -999999
            quadMinY = 999999
            if (TextureList[faceIndex] == 0) {
                Texture = assets.image`Test_Texture_0`
            } else if (TextureList[faceIndex] == 1) {
                Texture = assets.image`Test_Texture_1`
            } else if (TextureList[faceIndex] == 2) {
                Texture = assets.image`Test_Texture_2`
            }
            for (let corner = 0; corner <= 3; corner++) {
                pointIndex = faceIndex * 4 + corner
                Positions(PunktX[pointIndex], PunktY[pointIndex], PunktZ[pointIndex])
            }
            if (!(quadInvalid) && quadMaxX >= -200 && quadMinX <= 200 && quadMaxY >= -200 && quadMinY <= 200) {
                imagemapping.mapImageToQuad(
                Texture,
                DrawPunktX,
                DrawPunktY,
                Screen
                )
            }
        }
        scene.setBackgroundImage(Screen)
    }
}
//% block="Renderdistance %num"
export function Renderdistance (num: number) {
    RenderDistance = num
}
//% block="normal"
export function normal () {
    if (true) {
        cameradistance = 0
        nearest = 999999
        sum = 0
        for (let Index22 = 0; Index22 <= 3; Index22++) {
            i = PunktX.length - 4 + Index22
            relativeX = PunktX[i] - cameraPositionX
            relativeY = PunktY[i] - cameraPositionY
            relativeZ = PunktZ[i] - cameraPositionZ
            horizontalDepth = cameraForwardX * relativeX + cameraForwardZ * relativeZ
            sum += horizontalDepth * pitchCos - relativeY * pitchSin
            nearest = Math.min(nearest, horizontalDepth * pitchCos - relativeY * pitchSin)
        }
        if (nearest > RenderDistance) {
            for (let index = 0; index < 4; index++) {
                PunktX.pop()
                PunktY.pop()
                PunktZ.pop()
            }
            TextureList.pop()
            TypeList.pop()
            return
        }
    }
    if (true) {
        normalX = (PunktY[PunktY.length - 3] - PunktY[PunktY.length - 4]) * (PunktZ[PunktZ.length - 2] - PunktZ[PunktZ.length - 4]) - (PunktZ[PunktZ.length - 3] - PunktZ[PunktZ.length - 4]) * (PunktY[PunktY.length - 2] - PunktY[PunktY.length - 4])
        normalY = (PunktZ[PunktZ.length - 3] - PunktZ[PunktZ.length - 4]) * (PunktX[PunktX.length - 2] - PunktX[PunktX.length - 4]) - (PunktX[PunktX.length - 3] - PunktX[PunktX.length - 4]) * (PunktZ[PunktZ.length - 2] - PunktZ[PunktZ.length - 4])
        normalZ = (PunktX[PunktX.length - 3] - PunktX[PunktX.length - 4]) * (PunktY[PunktY.length - 2] - PunktY[PunktY.length - 4]) - (PunktY[PunktY.length - 3] - PunktY[PunktY.length - 4]) * (PunktX[PunktX.length - 2] - PunktX[PunktX.length - 4])
        Länge = Math.sqrt(normalX ** 2 + (normalY ** 2 + normalZ ** 2))
        Normal = []
        Q = []
        Normal.push(normalX / Länge)
        Normal.push(normalY / Länge)
        Normal.push(normalZ / Länge)
        normalZ = (PlayerX - PunktX[PunktX.length - 4]) * Normal[0] + (PlayerY - PunktY[PunktY.length - 4]) * Normal[1] + (PlayerZ - PunktZ[PunktZ.length - 4]) * Normal[2]
        Q.push(PlayerX - Normal[0] * normalZ)
        Q.push(PlayerY - Normal[1] * normalZ)
        Q.push(PlayerZ - Normal[2] * normalZ)
    }
    normalX = ((Q[0] - PunktX[PunktX.length - 4]) * (PunktX[PunktX.length - 3] - PunktX[PunktX.length - 4]) + (Q[1] - PunktY[PunktY.length - 4]) * (PunktY[PunktY.length - 3] - PunktY[PunktY.length - 4]) + (Q[2] - PunktZ[PunktZ.length - 4]) * (PunktZ[PunktZ.length - 3] - PunktZ[PunktZ.length - 4])) / ((PunktX[PunktX.length - 3] - PunktX[PunktX.length - 4]) ** 2 + (PunktY[PunktY.length - 3] - PunktY[PunktY.length - 4]) ** 2 + (PunktZ[PunktZ.length - 3] - PunktZ[PunktZ.length - 4]) ** 2)
    normalY = ((Q[0] - PunktX[PunktX.length - 4]) * (PunktX[PunktX.length - 2] - PunktX[PunktX.length - 4]) + (Q[1] - PunktY[PunktY.length - 4]) * (PunktY[PunktY.length - 2] - PunktY[PunktY.length - 4]) + (Q[2] - PunktZ[PunktZ.length - 4]) * (PunktZ[PunktZ.length - 2] - PunktZ[PunktZ.length - 4])) / ((PunktX[PunktX.length - 2] - PunktX[PunktX.length - 4]) ** 2 + (PunktY[PunktY.length - 2] - PunktY[PunktY.length - 4]) ** 2 + (PunktZ[PunktZ.length - 2] - PunktZ[PunktZ.length - 4]) ** 2)
    normalX = Math.max(0, Math.min(1, normalX))
    normalY = Math.max(0, Math.min(1, normalY))
    Q[0] = PunktX[PunktX.length - 4] + normalX * (PunktX[PunktX.length - 3] - PunktX[PunktX.length - 4]) + normalY * (PunktX[PunktX.length - 2] - PunktX[PunktX.length - 4])
    Q[1] = PunktY[PunktY.length - 4] + normalX * (PunktY[PunktY.length - 3] - PunktY[PunktY.length - 4]) + normalY * (PunktY[PunktY.length - 2] - PunktY[PunktY.length - 4])
    Q[2] = PunktZ[PunktZ.length - 4] + normalX * (PunktZ[PunktZ.length - 3] - PunktZ[PunktZ.length - 4]) + normalY * (PunktZ[PunktZ.length - 2] - PunktZ[PunktZ.length - 4])
    distance = Math.sqrt((PlayerX - Q[0]) ** 2 + ((PlayerY - Q[1]) ** 2 + (PlayerZ - Q[2]) ** 2))
    if (true) {
        if (PlayerRadius > distance) {
            if (distance > 0) {
                Normal[0] = (PlayerX - Q[0]) / distance
                Normal[1] = (PlayerY - Q[1]) / distance
                Normal[2] = (PlayerZ - Q[2]) / distance
            }
            if (!(TypeList[TypeList.length - 1] == "Player")) {
                if (TypeList[TypeList.length - 1] == "wall") {
                    PlayerX += Normal[0] * (PlayerRadius - distance)
                    PlayerZ += Normal[2] * (PlayerRadius - distance)
                }
                if (TypeList[TypeList.length - 1] != "floor") {
                    PlayerY += Normal[1] * (PlayerRadius - distance)
                }
                if (TypeList[TypeList.length - 1] != "stair") {
                    PlayerX += Normal[0] * (PlayerRadius - distance)
                    PlayerZ += Normal[2] * (PlayerRadius - distance)
                    PlayerY += Normal[1] * (PlayerRadius - distance)
                }
            }
        }
        cameradistance = sum / 4
        insertIndex = 0
        while (insertIndex < distancedrawlist.length && distancedrawlist[insertIndex] > cameradistance) {
            insertIndex += 1
        }
        distancedrawlist.insertAt(insertIndex, cameradistance)
        drawingindex.insertAt(insertIndex, TextureList.length - 1)
    }
}
//% block="Koordinaten"
export function Koordinaten () {
    if (true) {
        distancedrawlist = []
        drawingindex = []
        distancedrawlist = []
        drawingindex = []
        PunktX = []
        PunktY = []
        PunktZ = []
        TextureList = []
        TypeList = []
        if (true) {
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY - 25)
            PunktY.push(PlayerY - 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ + 25)
            TextureList.push(2)
            TypeList.push("Player")
            normal()
        }
        if (true) {
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX - 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY - 25)
            PunktY.push(PlayerY - 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ - 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ - 25)
            TextureList.push(2)
            TypeList.push("Player")
            normal()
        }
        if (true) {
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY - 25)
            PunktY.push(PlayerY - 25)
            PunktZ.push(PlayerZ - 25)
            PunktZ.push(PlayerZ - 25)
            PunktZ.push(PlayerZ - 25)
            PunktZ.push(PlayerZ - 25)
            TextureList.push(2)
            TypeList.push("Player")
            normal()
        }
        if (true) {
            PunktX.push(PlayerX + 25)
            PunktX.push(PlayerX + 25)
            PunktX.push(PlayerX + 25)
            PunktX.push(PlayerX + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY - 25)
            PunktY.push(PlayerY - 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ - 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ - 25)
            TextureList.push(2)
            TypeList.push("Player")
            normal()
        }
        if (true) {
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY + 25)
            PunktY.push(PlayerY + 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ - 25)
            PunktZ.push(PlayerZ - 25)
            TextureList.push(2)
            TypeList.push("Player")
            normal()
        }
    }
    if (true) {
        if (true) {
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktX.push(PlayerX - 25)
            PunktX.push(PlayerX + 25)
            PunktY.push(PlayerY - 25)
            PunktY.push(PlayerY - 25)
            PunktY.push(PlayerY - 25)
            PunktY.push(PlayerY - 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ + 25)
            PunktZ.push(PlayerZ - 25)
            PunktZ.push(PlayerZ - 25)
            TextureList.push(2)
            TypeList.push("Player")
            normal()
        }
        for (let index2 = 0; index2 <= 10; index2++) {
            if (true) {
                PunktX.push(-100)
                PunktX.push(0)
                PunktX.push(-100)
                PunktX.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktZ.push(0 + index2 * 100)
                PunktZ.push(0 + index2 * 100)
                PunktZ.push(-100 + index2 * 100)
                PunktZ.push(-100 + index2 * 100)
                TextureList.push(0)
                TypeList.push("floor")
                normal()
            }
        }
        for (let index3 = 0; index3 <= 10; index3++) {
            if (true) {
                PunktX.push(100)
                PunktX.push(0)
                PunktX.push(100)
                PunktX.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktZ.push(0 + index3 * 100)
                PunktZ.push(0 + index3 * 100)
                PunktZ.push(-100 + index3 * 100)
                PunktZ.push(-100 + index3 * 100)
                TextureList.push(0)
                TypeList.push("floor")
                normal()
            }
        }
        for (let index4 = 0; index4 <= 10; index4++) {
            if (true) {
                PunktX.push(200)
                PunktX.push(100)
                PunktX.push(200)
                PunktX.push(100)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktZ.push(0 + index4 * 100)
                PunktZ.push(0 + index4 * 100)
                PunktZ.push(-100 + index4 * 100)
                PunktZ.push(-100 + index4 * 100)
                TextureList.push(0)
                TypeList.push("floor")
                normal()
            }
        }
        for (let index5 = 0; index5 <= 10; index5++) {
            if (true) {
                PunktX.push(300)
                PunktX.push(200)
                PunktX.push(300)
                PunktX.push(200)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktY.push(0)
                PunktZ.push(0 + index5 * 100)
                PunktZ.push(0 + index5 * 100)
                PunktZ.push(-100 + index5 * 100)
                PunktZ.push(-100 + index5 * 100)
                TextureList.push(0)
                TypeList.push("floor")
                normal()
            }
        }
    }
}
//% block="Positions %X %Y %Z"
export function Positions (X: number, Y: number, Z: number) {
    if (true) {
        relativeX = X - cameraPositionX
        relativeY = Y - cameraPositionY
        relativeZ = Z - cameraPositionZ
        point1CameraX = cameraRightX * relativeX + cameraRightZ * relativeZ
        horizontalDepth2 = cameraForwardX * relativeX + cameraForwardZ * relativeZ
        point1CameraY = relativeY * pitchCos + horizontalDepth2 * pitchSin
        point1Depth = horizontalDepth2 * pitchCos - relativeY * pitchSin
        if (point1Depth < nearClip) {
            quadInvalid = true
            DrawPunktX.push(0)
            DrawPunktY.push(0)
            return
        }
        point1ScreenX = point1CameraX * cameraFocalLength / point1Depth
        point1ScreenY = point1CameraY * cameraFocalLength / point1Depth
        point1PerspectiveScale = 10000 / point1Depth
        quadMaxX = Math.max(quadMaxX, point1ScreenX)
        quadMinX = Math.min(quadMinX, point1ScreenX)
        quadMaxY = Math.max(quadMaxY, point1ScreenY)
        quadMinY = Math.min(quadMinY, point1ScreenY)
        DrawPunktX.push(point1ScreenX + 80)
        DrawPunktY.push(point1ScreenY + 60)
        return
    }
}
//% block="start"
export function start () {
    cameraHeight = 0
    point1Visible = 0
    point2WorldZ = 0
    point2WorldX = 0
    point1WorldX = 0
    nearClip = 1
    cameraFovDegrees = 70
    cameraFocalLength = 80 / Math.tan(cameraFovDegrees * Math.PI / 360)
    RenderDistance = 1000
    PlayerRadius = 50
    cameraRadius = 350
    cameraPitch = -0.5
    PlayerY = -10
}
game.onUpdate(function () {
    if (browserEvents.ArrowLeft.isPressed()) {
        cameraYaw += 0.1
    }
    if (browserEvents.ArrowRight.isPressed()) {
        cameraYaw += 0 - 0.1
    }
    if (browserEvents.ArrowUp.isPressed()) {
        cameraPitch += 0 - 0.05
    }
    if (browserEvents.ArrowDown.isPressed()) {
        cameraPitch += 0.05
    }
    cameraPitch = Math.max(-1.3, Math.min(1.3, cameraPitch))
    cameraRightX = Math.cos(cameraYaw)
    cameraRightZ = Math.sin(cameraYaw)
    cameraForwardX = 0 - Math.sin(cameraYaw)
    cameraForwardZ = Math.cos(cameraYaw)
    pitchCos = Math.cos(cameraPitch)
    pitchSin = Math.sin(cameraPitch)
    if (browserEvents.W.isPressed()) {
        PlayerX += cameraForwardX * 10
        PlayerZ += cameraForwardZ * 10
    }
    if (browserEvents.S.isPressed()) {
        PlayerX += 0 - cameraForwardX * 10
        PlayerZ += 0 - cameraForwardZ * 10
    }
    if (browserEvents.D.isPressed()) {
        PlayerX += cameraForwardZ * 10
        PlayerZ += 0 - cameraForwardX * 10
    }
    if (browserEvents.A.isPressed()) {
        PlayerX += 0 - cameraForwardZ * 10
        PlayerZ += cameraForwardX * 10
    }
    if (browserEvents.Space.isPressed()) {
        PlayerY += -15
    }
    if (browserEvents.Shift.isPressed()) {
        PlayerY += 15
    }
    cameraPositionX = PlayerX - cameraForwardX * cameraRadius * pitchCos
    cameraPositionZ = PlayerZ - cameraForwardZ * cameraRadius * pitchCos
    cameraPositionY = PlayerY + cameraRadius * pitchSin
    Koordinaten()
    Draw()
})

}
