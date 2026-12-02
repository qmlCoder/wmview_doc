<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import VPFlyout from "vitepress/dist/client/theme-default/components/VPFlyout.vue";
import VPMenuLink from "vitepress/dist/client/theme-default/components/VPMenuLink.vue";
import { counterpartLink } from "./i18n-routes";

const { site, localeIndex, page, theme, hash } = useData();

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
</script>

<template>
  <VPFlyout
    v-if="localeLinks.length && currentLang.label"
    class="VPNavBarTranslations"
    icon="vpi-languages"
    :label="theme.langMenuLabel || 'Change language'"
  >
    <div class="items">
      <p class="title">{{ currentLang.label }}</p>

      <template v-for="locale in localeLinks" :key="locale.link">
        <VPMenuLink
          :item="locale"
          :lang="locale.lang"
          :hreflang="locale.lang"
          rel="alternate"
          :dir="locale.dir"
        />
      </template>
    </div>
  </VPFlyout>
</template>

<style scoped>
.VPNavBarTranslations {
  display: none;
}

@media (min-width: 1280px) {
  .VPNavBarTranslations {
    display: flex;
    align-items: center;
  }
}

.title {
  padding: 0 24px 0 12px;
  line-height: 32px;
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
</style>
