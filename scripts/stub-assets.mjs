export async function load(url, context, nextLoad) {
  if (/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/.test(url)) {
    return {
      format: 'module',
      source: `export default ${JSON.stringify({ src: url, width: 1, height: 1 })};`,
      shortCircuit: true,
    }
  }
  return nextLoad(url, context)
}
