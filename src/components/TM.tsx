import { Fragment, type ReactNode } from 'react'

/** Small superscript trademark sign, placed right after the GameVault name. */
export function TM() {
  return <sup className="tm">™</sup>
}

/** Renders a plain string, adding a small ™ after each "GameVault". */
export function withTM(text: string): ReactNode {
  const parts = text.split('GameVault')
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <>
          GameVault
          <TM />
        </>
      )}
    </Fragment>
  ))
}
