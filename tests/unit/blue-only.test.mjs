import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8')
const app=read('src/App.vue')
assert.match(app,/<BlueExperience\s*\/>/)
assert.doesNotMatch(app,/RouterView|appearance-switch|localStorage|CRYSTAL/)
for(const file of ['src/views/BlueExperience.vue','src/views/AboutProfileView.vue'])assert.doesNotMatch(read(file),/SuggestionCard/)
assert.match(read('src/views/BlueExperience.vue'),/<DalianMapCard\s*\/>/)
assert.match(read('deploy/suggestions/nginx-location.conf'),/location = \/api\/suggestions \{ return 410; \}/)
console.log('Blue-only UI, removed suggestion entry and public endpoint block passed.')
