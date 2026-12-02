import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractablesByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {findSceneObjectByName, sleep} from "Leaf.lspkg/Utils/common/Utils"
import {expect} from "Leaf.lspkg/Utils/common/Expect"

@component
export class TempoPinch extends Scenario {
  async run(): Promise<void> {
    const hand = new DefaultLeafInteractor()
    await sleep(500)
    const text = findSceneObjectByName("Tempo readout").getComponent("Component.Text")
    const start = parseInt(text.text, 10)
    // Also exercise reversal when another scenario has left the clock at its upper limit.
    const delta = start === 180 ? -5 : 5
    const targets = delta > 0 ? ["Faster", "Slower"] : ["Slower", "Faster"]
    for (let i = 0; i < targets.length; i++) {
      const target = findInteractablesByName(targets[i], undefined, true)[0]
      if (!target) throw new Error("Missing interactable " + targets[i])
      await hand.trigger(target)
      await sleep(120)
      expect(parseInt(text.text, 10)).toBe(i === 0 ? start + delta : start)
    }
  }
}
