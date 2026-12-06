import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { mapper } from 'lxc-idmapper'

const readOutput = (path) => readFile(new URL(`../.output/public/${path}`, import.meta.url), 'utf8')
const routes = [
  '',
  'posts/',
  'posts/production-calendar/',
  'projects/',
  'projects/muuto/',
  'projects/lxc-id-mapper/',
]
const domain = 'https://hywax.space/'

test('all 12 pages contain their language, content and matching canonical and alternate links', async () => {
  for (const prefix of ['', 'ru/']) {
    for (const route of routes) {
      const file = await readOutput(`${prefix}${route}index.html`)
      assert.match(file, /<h1(?:\s[^>]*)?>[^<]+<\/h1>/)
      assert.ok(file.includes(`<html  dir="ltr" lang="${prefix ? 'ru-RU' : 'en-US'}"`), `${prefix}${route} language`)
      assert.ok(file.includes(`rel="canonical" href="${domain}${prefix}${route}"`), `${prefix}${route} canonical`)
      assert.ok(file.includes(`href="${domain}${route}" hreflang="en"`))
      assert.ok(file.includes(`href="${domain}ru/${route}" hreflang="ru"`))
    }
  }
})

test('blog, projects and contributions survive prerendering', async () => {
  const contributions = JSON.parse(await readOutput('contributions'))
  assert.ok(Array.isArray(contributions))
  assert.ok(contributions.length > 0)
  for (const prefix of ['', 'ru/']) {
    const article = await readOutput(`${prefix}posts/production-calendar/index.html`)
    assert.equal(article.match(/<details[\s>]/g)?.length, 4)
    for (const country of [
      'russia',
      'kazakhstan',
      'belarus',
      'uzbekistan',
    ]) {
      assert.ok(article.includes(`/ics/${country}.ics`))
    }
    const projects = await readOutput(`${prefix}projects/index.html`)
    assert.equal(projects.match(/class="index-row index-project-row/g)?.length, 14)
    for (const name of [
      'Nuxt Cron',
      'Phaser Game',
      'Mafl',
      'LXC ID Mapper',
      'Muuto',
      'Renovate Bot',
    ]) {
      assert.ok(projects.includes(name), `${prefix} projects: ${name}`)
    }
    assert.ok(projects.includes(contributions[0].url))
  }
})

test('four feeds retain the exact bytes from public/', async () => {
  for (const country of [
    'russia',
    'kazakhstan',
    'belarus',
    'uzbekistan',
  ]) {
    const path = `ics/${country}.ics`
    const source = await readFile(new URL(`../public/${path}`, import.meta.url))
    const output = await readFile(new URL(`../.output/public/${path}`, import.meta.url))
    assert.deepEqual(output, source)
  }
})

test('robots and sitemap advertise the 12 canonical URLs', async () => {
  const robots = await readOutput('robots.txt')
  assert.ok(robots.includes(`Sitemap: ${domain}sitemap.xml`))
  const sitemap = await readOutput('sitemap.xml')
  const locations = [
    ...sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
  ].map(([, location]) => location)
  assert.deepEqual(new Set(locations), new Set(routes.flatMap((route) => [`${domain}${route}`, `${domain}ru/${route}`])))
  assert.equal(locations.length, 12)
})

test('LXC ID Mapper generates disjoint ranges and grants the host IDs', () => {
  const { idMap, subId } = mapper([
    { containerId: 44, hostId: 44 },
    { containerId: 106, hostId: 104 },
  ])
  assert.equal(idMap[2], '45 100045 61')
  assert.deepEqual(subId, ['root:44:1', 'root:104:1'])
  let next = 0
  for (const range of idMap) {
    const [start, , count] = range.split(' ').map(Number)
    assert.equal(start, next)
    assert.ok(count > 0)
    next += count
  }
  assert.equal(next, 65536)
})
