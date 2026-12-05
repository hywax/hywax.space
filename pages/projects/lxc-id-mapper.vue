<template>
  <article v-if="page" class="prose">
    <NuxtLink :to="localePath('projects')" class="text-link article-back">
      <span aria-hidden="true">←</span> {{ $t('projects.title') }}
    </NuxtLink>
    <h1>{{ page.title }}</h1>
    <p>{{ page.description }}</p>
    <ContentRenderer v-if="page.body.value.length" :value="page" />

    <a href="https://github.com/hywax/lxc-idmapper" target="_blank" rel="nofollow"><span class="i-uil:github-alt" /> {{ $t('projects.view.github') }}</a>
    <a href="https://www.npmjs.com/package/lxc-idmapper" target="_blank" rel="nofollow" class="ml-3"><span class="i-teenyicons:npm-solid" /> {{ $t('projects.view.npm') }}</a>

    <h2>{{ $t('projects.lxcIdMapper.mapping.title') }}</h2>

    <p>{{ $t('projects.lxcIdMapper.mapping.text') }}</p>

    <table>
      <thead>
        <tr>
          <th>{{ $t('projects.lxcIdMapper.mapping.table.containerId') }}</th>
          <th>{{ $t('projects.lxcIdMapper.mapping.table.hostId') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in items" :key="index">
          <td>
            <input v-model="item.containerId" :aria-label="`${$t('projects.lxcIdMapper.mapping.table.containerId')} ${index + 1}`" type="number" :placeholder="$t('projects.lxcIdMapper.mapping.table.placeholder', [1000])" class="h-10 border mt-1 rounded border-gray:10 bg-gray:10 px-4 w-full placeholder:color-gray:40">
          </td>
          <td>
            <input v-model="item.hostId" :aria-label="`${$t('projects.lxcIdMapper.mapping.table.hostId')} ${index + 1}`" type="number" :placeholder="$t('projects.lxcIdMapper.mapping.table.placeholder', [1005])" class="h-10 border mt-1 rounded border-gray:10 bg-gray:10 px-4 w-full placeholder:color-gray:40">
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="map.subId.length">
      <h2>{{ $t('projects.lxcIdMapper.instructions.title') }}</h2>
      <p>1. {{ $t('projects.lxcIdMapper.instructions.add') }} <code>/etc/pve/lxc/%id%.conf</code>:</p>
      <pre><code>{{ map.idMap }}</code></pre>

      <p>2. {{ $t('projects.lxcIdMapper.instructions.add') }} <code>/etc/subuid</code>:</p>
      <pre><code>{{ map.subId }}</code></pre>

      <p>3. {{ $t('projects.lxcIdMapper.instructions.add') }} <code>/etc/subgid</code>:</p>
      <pre><code>{{ map.subId }}</code></pre>
    </div>
  </article>
</template>

<script setup lang="ts">
  import type { MapperMatch } from 'lxc-idmapper'
  import { mapper } from 'lxc-idmapper'

  type MapperMatchNullable = { [P in keyof MapperMatch]: MapperMatch[P] | null }

  const localePath = useLocalePath()
  const { data } = await useLocaleContent()
  const page = computed(() => data.value?.page)
  useDocumentSeo(page)

  const items = ref<MapperMatchNullable[]>([
    { containerId: null, hostId: null },
  ])

  const countEmptyItems = computed(() => items.value.filter((item) => !item.containerId && !item.hostId).length)

  watch(items, (newItems) => {
    const last = newItems.at(-1)
    if (last && last.containerId !== null && last.hostId !== null) {
      items.value.push({ containerId: null, hostId: null })
    }

    if (countEmptyItems.value >= 2) {
      items.value = items.value
        .filter((item) => item.containerId || item.hostId)
        .concat({ containerId: null, hostId: null })
    }
  }, { deep: true })

  const map = computed(() => {
    const matches: MapperMatch[] = items.value
      .map((item) => ({
        containerId: item.containerId || 0,
        hostId: item.hostId || 0,
      }))
      .filter((item) => item.containerId && item.hostId)

    try {
      const result = mapper(matches)

      return {
        idMap: result.idMap.reduce<string[]>((acc, item) => {
          acc.push(...[
            `lxc.idmap: u ${item}`,
            `lxc.idmap: g ${item}`,
          ])

          return acc
        }, []).join('\n'),
        subId: result.subId.join('\n'),
      }
    } catch (error) {
      console.error(error)
    }

    return {
      idMap: [],
      subId: [],
    }
  })
</script>
