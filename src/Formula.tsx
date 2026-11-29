import katex from 'katex'

export function Formula({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: true, trust: false })
  const Wrapper = display ? 'div' : 'span'
  return <Wrapper className={display ? 'formula-block' : undefined} dangerouslySetInnerHTML={{ __html: html }} />
}
