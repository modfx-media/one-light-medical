import assert from 'node:assert/strict'
import test from 'node:test'

import { htmlToTwinMarkdown } from './html'

const PAGE = `<!doctype html><html><head><title>About Us</title></head><body>
<header>Nav</header>
<main>
  <h1>About Us</h1>
  <p>Visible clinic copy.</p>
  <p><a href="/contact/">Book</a> or <a href="mailto:wecare@onelightmedical.com">email</a>.</p>
  <p><a href="#team">Team</a></p>
  <img src="/hero.png" alt="Clinic exterior" />
  <img src="/deco.png" alt="" />
  <script>secret()</script>
  <iframe src="https://example.com/form"></iframe>
  <dialog open><p>Modal form contents</p></dialog>
  <details><summary>Question?</summary><p>Answer stays.</p></details>
  <p hidden>Hidden draft</p>
  <button type="button">Intake Form</button>
</main>
<footer>Footer</footer>
</body></html>`

test('twin markdown comes from main, keeps visible copy, and drops chrome and forms', () => {
  const markdown = htmlToTwinMarkdown(PAGE, '/about-us/')
  assert.match(markdown, /^# About Us\n/)
  assert.equal(markdown.match(/^# About Us$/gm)?.length, 1)
  assert.match(markdown, /Visible clinic copy\./)
  assert.match(markdown, /\[Book\]\(https:\/\/onelightmedical\.com\/contact\/\)/)
  assert.match(markdown, /mailto:wecare@onelightmedical.com/)
  assert.match(markdown, /https:\/\/onelightmedical\.com\/about-us\/#team/)
  assert.match(markdown, /!\[Clinic exterior\]\(https:\/\/onelightmedical\.com\/hero\.png\)/)
  assert.match(markdown, /### Question\?/)
  assert.match(markdown, /Answer stays\./)
  assert.match(markdown, /Intake Form/)
  assert.match(markdown, /Source: https:\/\/onelightmedical\.com\/about-us\//)
  assert.doesNotMatch(markdown, /Nav/)
  assert.doesNotMatch(markdown, /Footer/)
  assert.doesNotMatch(markdown, /secret/)
  assert.doesNotMatch(markdown, /Modal form contents/)
  assert.doesNotMatch(markdown, /Hidden draft/)
  assert.doesNotMatch(markdown, /deco\.png/)
  assert.doesNotMatch(markdown, /<iframe/)
})
