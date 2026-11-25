import { Environment, Lightformer } from '@react-three/drei'

/**
 * Studio reflections built from light panels (no HDR download):
 * large soft key top-left, one green rim on the right, near-black fill.
 */
export function StudioLights({ rim = 2.2, keyLight = 1.6 }: { rim?: number; keyLight?: number }) {
  return (
    <>
      <ambientLight intensity={0.04} />
      <directionalLight position={[-4, 6, 5]} intensity={1.1} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#030403']} />
        {/* key: big soft box, top-left */}
        <Lightformer form="rect" intensity={keyLight} position={[-5, 6, 3]} rotation={[-Math.PI / 4, -Math.PI / 6, 0]} scale={[6, 3, 1]} />
        {/* thin strips: give glass edges crisp white highlight lines */}
        <Lightformer form="rect" intensity={4} position={[-3, 2, 6]} rotation-y={Math.PI / 8} scale={[0.25, 8, 1]} />
        <Lightformer form="rect" intensity={3} position={[3, 4, 6]} rotation-y={-Math.PI / 8} scale={[8, 0.2, 1]} />
        {/* rim: green strip, right */}
        <Lightformer form="rect" intensity={rim} color="#49d257" position={[6, 1, -1]} rotation-y={-Math.PI / 2} scale={[1.2, 9, 1]} />
        {/* faint top bounce so glass edges catch a line */}
        <Lightformer form="rect" intensity={0.8} position={[0, 7, -4]} rotation-x={Math.PI / 2} scale={[12, 1, 1]} />
      </Environment>
    </>
  )
}
