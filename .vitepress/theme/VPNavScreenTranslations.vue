<script setup lang="ts">
import { computed, ref } from "vue";
import { useData } from "vitepress";
import VPLink from "vitepress/dist/client/theme-default/components/VPLink.vue";
import { counterpartLink } from "./i18n-routes";

const { site, localeIndex, page, hash } = useData();

const currentLang = computed(() => {
  const locale = site.value.locales[localeIndex.value];
  return {
    label: locale?.label,
    link:
      locale?.link ||
      (localeIndex.value === "root" ? "/" : `/${localeIndex.value}/`),
  };
});

const localeLinks = computed(() =>
  Object.entries(site.value.locales).flatMap(([key, locale]) =>
    locale.label === currentLang.value.label
      ? []
      : [
          {
            text: locale.label,
            link:
              counterpartLink(
                page.value.relativePath,
                key,
                locale,
                !!site.value.cleanUrls,
              ) + hash.value,
            lang: locale.lang,
            dir: locale.dir,
          },
        ],
  ),
);

const isOpen = ref(false);

function toggle() {
  isOpen.value = !isOpen.value;
}
</script>

<template>
  <div
    v-if="localeLinks.length && currentLang.label"
    class="VPNavScreenTranslations"
    :class="{ open: isOpen }"
  >
    <button class="title" @click="toggle">
      <span class="vpi-languages icon lang" />
      {{ currentLang.label }}
      <span class="vpi-chevron-down icon chevron" />
    </button>

    <ul class="list">
      <li v-for="locale in localeLinks" :key="locale.link" class="item">
        <VPLink
          class="link"
          :href="locale.link"
          :lang="locale.lang"
          :dir="locale.dir"
        >
          {{ locale.text }}
        </VPLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.VPNavScreenTranslations {
  height: 24px;
  overflow: hidden;
}

.VPNavScreenTranslations.open {
  height: auto;
}

.title {
  display: flex;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.icon {
  font-size: 16px;
}

.icon.lang {
  margin-right: 8px;
}

.icon.chevron {
  margin-left: 4px;
}

.list {
  padding: 4px 0 0 24px;
}

.link {
  line-height: 32px;
  font-size: 13px;
  color: var(--vp-c-text-1);
}
</style>
