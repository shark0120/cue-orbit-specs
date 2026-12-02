import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {ElementContent} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {BeatClock, beadAt, SITES, START_BPM, MIN_BPM, MAX_BPM} from "./BeatClock"
import {roundMesh} from "./OrbitMeshes"

const MINT = [0.40, 1.0, 0.82]
const GOLD = [1.0, 0.76, 0.35]
const INK = [0.06, 0.08, 0.11]
const PEARL = [0.84, 0.92, 1.0]

@component
export class CueOrbit extends BaseScriptComponent {
  @input camera: Camera
  @input ink: Material

  private clock: BeatClock
  private bead: Transform
  private destination: Transform
  private impact: Transform
  private tempoText: Text
  private limitText: Text
  private controls: {step: number, button: Button, content: ElementContent}[] = []
  private lastBeat = -1
  private lastCountIn = -1
  private countInContent: ElementContent

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => this.startPractice())
  }

  private child(name: string, x: number, y: number, z: number): SceneObject {
    const object = global.scene.createSceneObject(name)
    object.setParent(this.sceneObject)
    object.layer = this.sceneObject.layer
    object.getTransform().setLocalPosition(new vec3(x, y, z))
    return object
  }

  private marker(name: string, mesh: RenderMesh, x = 0, y = 0, z = 0): Transform {
    const object = this.child(name, x, y, z)
    const visual = object.createComponent("Component.RenderMeshVisual")
    visual.mesh = mesh
    visual.mainMaterial = this.ink
    return object.getTransform()
  }

  private backing(face: Transform, mesh: RenderMesh): void {
    const edge = this.marker(face.getSceneObject().name + " outline", mesh)
    edge.getSceneObject().setParent(face.getSceneObject())
    edge.setLocalPosition(new vec3(0, 0, -0.08))
  }

  private outlineText(label: Text): void {
    label.outlineSettings.enabled = true
    label.outlineSettings.size = 0.38
    label.outlineSettings.fill.color = new vec4(0.05, 0.07, 0.09, 1)
  }

  private label(name: string, value: string, x: number, y: number, z: number, size: number): Text {
    const label = this.child(name, x, y, z).createComponent("Component.Text")
    label.horizontalAlignment = HorizontalAlignment.Center
    label.verticalAlignment = VerticalAlignment.Center
    label.horizontalOverflow = HorizontalOverflow.Overflow
    label.verticalOverflow = VerticalOverflow.Overflow
    label.textFill.color = new vec4(0.91, 0.97, 1.0, 1)
    this.outlineText(label)
    label.depthTest = true
    label.size = size
    label.text = value
    return label
  }

  private control(name: string, text: string, x: number, y: number, width: number, textSize: number) {
    const object = this.child(name, x, y, 2)
    const button = object.createComponent(Button.getTypeName()) as Button
    button.setVariant({theme: "System3", shape: "Capsule", style: "Secondary"})
    button.size = new vec3(width, 5, 1)
    button.initialize()
    const content = addContentToElement(object, {text, textSize})
    content.onInitialized.add(() => {
      const caption = content.textComponent
      if (caption) {
        caption.weight = 700
        this.outlineText(caption)
      }
    })
    return {button, content}
  }

  private tempoControl(x: number, steps: number): void {
    const {button, content} = this.control(steps < 0 ? "Slower" : "Faster", steps < 0 ? "−5" : "+5", x, -13, 8, 102)
    this.controls.push({step: steps, button, content})
    button.onTriggerUp.add(() => {
      this.clock.changeTempo(steps, getTime())
      this.tempoText.text = this.clock.bpm + " BPM"
      this.refreshControls()
    })
  }

  private refreshControls(): void {
    this.limitText.text = this.clock.bpm === MIN_BPM ? "Minimum tempo" :
      this.clock.bpm === MAX_BPM ? "Maximum tempo" : ""
    for (const control of this.controls) {
      const lower = control.step < 0
      const atLimit = this.clock.bpm === (lower ? MIN_BPM : MAX_BPM)
      if (control.button.inactive === atLimit) continue
      control.content.text = atLimit ? (lower ? "MIN" : "MAX") : (lower ? "−5" : "+5")
      control.button.inactive = atLimit
    }
  }

  private startPractice(): void {
    // The interactive scene can replace its authored camera pose during its first update.
    let initialFramePlaced = false
    const placement = this.createEvent("LateUpdateEvent")
    placement.bind(() => {
      const viewer = this.camera.getSceneObject().getTransform()
      const anchor = this.sceneObject.getTransform()
      anchor.setWorldPosition(viewer.getWorldTransform().multiplyPoint(new vec3(0, -4, -100)))
      anchor.setWorldRotation(viewer.getWorldRotation())
      // The next tracked frame also carries the preview camera's configured pitch.
      placement.enabled = !initialFramePlaced
      initialFramePlaced = true
    })

    const siteRing = roundMesh(1.02, 0.78, PEARL)
    const siteBacking = roundMesh(1.18, 0, INK)
    const trail = roundMesh(0.13, 0, [0.48, 0.65, 0.71])
    SITES.forEach((p, i) => {
      const site = this.marker("Landing " + (i + 1), siteRing, p[0], p[1], p[2])
      this.backing(site, siteBacking)
      // Keep the count outside the travel path.
      this.label("Count " + (i + 1), String(i + 1), p[0] * 1.29, p[1] * 1.48, p[2], 70)
      for (let tick = 1; tick <= 7; tick++) {
        const pos = beadAt(i, tick / 8)
        this.marker("Guide " + i + "." + tick, trail, pos.x, pos.y, pos.z)
      }
    })
    this.marker("Downbeat rim", roundMesh(1.42, 1.26, GOLD), 0, 6, 0)
    this.bead = this.marker("Pulse", roundMesh(0.64, 0, PEARL))
    this.backing(this.bead, roundMesh(0.86, 0, INK))
    this.impact = this.marker("Current beat", roundMesh(0.71, 0, GOLD))
    this.destination = this.marker("Next landing", roundMesh(1.80, 1.52, MINT))
    this.backing(this.destination, roundMesh(2.02, 1.30, INK))
    this.tempoText = this.label("Tempo readout", START_BPM + " BPM", 0, -13, 2.15, 84)
    this.limitText = this.label("Tempo boundary", "", 0, -10.55, 2.15, 49)
    this.clock = new BeatClock(getTime())
    this.tempoControl(-9, -1)
    this.tempoControl(9, 1)
    const countIn = this.control("Count in", "Count in", 0, -19, 15, 80)
    this.countInContent = countIn.content
    countIn.button.onTriggerUp.add(() => this.clock.startCountIn(getTime()))
    this.draw()
    this.createEvent("UpdateEvent").bind(() => this.draw())
  }

  private draw(): void {
    const frame = this.clock.sample(getTime())
    const stageChanged = frame.countIn !== this.lastCountIn
    if (stageChanged) {
      this.lastCountIn = frame.countIn
      this.countInContent.text = frame.countIn ? "Ready " + frame.countIn : "Count in"
      this.impact.getSceneObject().enabled = frame.countIn === 0
      this.bead.getSceneObject().enabled = frame.countIn < 2
    }
    if (frame.current !== this.lastBeat || stageChanged) {
      this.lastBeat = frame.current
      const from = SITES[frame.current], to = SITES[frame.next]
      this.impact.setLocalPosition(new vec3(from[0], from[1], from[2] + 0.04))
      this.destination.setLocalPosition(new vec3(to[0], to[1], to[2] + 0.06))
    }
    const p = beadAt(frame.current, frame.phase)
    this.bead.setLocalPosition(new vec3(p.x, p.y, p.z + 0.14))
    const radius = 1 - 0.38 * frame.phase
    this.impact.setLocalScale(new vec3(radius, radius, 1))
  }
}
