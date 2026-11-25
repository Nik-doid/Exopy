import { Bloom, ChromaticAberration, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing'
import { BlendFunction, ToneMappingMode } from 'postprocessing'
import { useMemo } from 'react'
import { Vector2 } from 'three'

/**
 * Post stack: Bloom (only emissive > threshold), subtle chromatic fringing, vignette.
 * ToneMapping is folded into the same merged EffectPass (postprocessing merges compatible effects).
 */
export function Effects({ bloom = 1, threshold = 0.85 }: { bloom?: number; threshold?: number }) {
  const offset = useMemo(() => new Vector2(0.0007, 0.0005), [])
  return (
    <EffectComposer multisampling={2}>
      <Bloom luminanceThreshold={threshold} luminanceSmoothing={0.15} mipmapBlur intensity={bloom} radius={0.5} />
      <ChromaticAberration offset={offset} radialModulation modulationOffset={0.35} blendFunction={BlendFunction.NORMAL} />
      <Vignette offset={0.32} darkness={0.55} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}
