<template>
  <div class="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 flex flex-col">
    <!-- Top Header Navigation -->
    <header class="sticky top-0 z-40 backdrop-blur-xl bg-white/85 dark:bg-zinc-900/85 border-b border-slate-200 dark:border-zinc-800">
      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <!-- Brand Info -->
        <div class="flex items-center gap-3 min-w-0">
          <img
            :src="assets.logo"
            alt="Appie Design System Logo"
            class="w-10 h-10 rounded-xl object-cover shadow-md border border-slate-200/50 dark:border-zinc-700"
          />
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <h1 class="font-extrabold text-lg tracking-tight truncate">
                Appie Design System
              </h1>
              <span class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/30">
                v{{ pkgVersion }}
              </span>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400 truncate">
              {{ pkgName }} · 동적 컴포넌트 플레이그라운드 & API 탐색기
            </p>
          </div>
        </div>

        <!-- Quick Theme Palette Bar & View Switcher -->
        <div class="flex items-center gap-3 flex-wrap justify-end">
          <!-- Primary Palette Quick Selector -->
          <div class="hidden xl:flex items-center gap-1.5 bg-slate-100 dark:bg-zinc-800/90 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-700/80">
            <img
              :src="assets['icon-theme']"
              alt="Theme"
              class="w-4 h-4 rounded object-cover mr-1"
            />
            <span class="text-xs font-semibold text-slate-600 dark:text-slate-300 mr-1">
              Primary:
            </span>
            <button
              type="button"
              class="px-2 py-0.5 rounded-md text-[11px] font-semibold transition border"
              :class="
                selectedPrimary === undefined
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-zinc-900'
                  : 'bg-white/70 dark:bg-zinc-900/60 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-zinc-700 hover:opacity-80'
              "
              @click="selectedPrimary = undefined"
            >
              Unset
            </button>
            <button
              v-for="palette in system.palettes"
              :key="palette"
              type="button"
              :title="`theme.primary: '${palette}'`"
              class="w-5 h-5 rounded-full transition transform flex items-center justify-center border"
              :class="
                selectedPrimary === palette
                  ? 'scale-125 ring-2 ring-offset-1 ring-slate-900 dark:ring-white border-white'
                  : 'opacity-80 hover:opacity-100 hover:scale-110 border-black/10'
              "
              :style="{ backgroundColor: getPaletteHex(palette, 500) }"
              @click="selectedPrimary = palette"
            />
          </div>

          <!-- Top View Mode Toggle Buttons -->
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              class="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition border"
              :class="
                activeView === 'workbench'
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-sky-500 dark:border-sky-400'
                  : 'bg-white dark:bg-zinc-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-zinc-700 hover:bg-slate-100'
              "
              @click="activeView = 'workbench'"
            >
              <img :src="assets['icon-playground']" alt="Workbench" class="w-4 h-4 rounded object-cover" />
              <span>컴포넌트 테스트 ({{ system.entries.length }})</span>
            </button>
            <button
              type="button"
              class="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition border"
              :class="
                activeView === 'config'
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-sky-500 dark:border-sky-400'
                  : 'bg-white dark:bg-zinc-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-zinc-700 hover:bg-slate-100'
              "
              @click="activeView = 'config'"
            >
              <img :src="assets['icon-theme']" alt="Config" class="w-4 h-4 rounded object-cover" />
              <span>전역 테마 & 기본값 ({{ modifiedDefaultsCount }})</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content Area -->
    <div class="max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Left Sidebar: Dynamic Component & Service Explorer -->
      <aside class="lg:col-span-3 xl:col-span-2 lg:sticky lg:top-20 space-y-4 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 shadow-sm">
        <!-- Search Input with Generated Search Icon -->
        <div class="relative">
          <img
            :src="assets['icon-search']"
            alt="Search"
            class="w-4 h-4 rounded object-cover absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            v-model="sidebarQuery"
            type="text"
            placeholder="컴포넌트 / 속성 검색..."
            class="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <!-- Global Theme & Config Navigation Item -->
        <div>
          <div class="flex items-center gap-2 px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            <img :src="assets['icon-theme']" alt="Config" class="w-3.5 h-3.5 rounded object-cover" />
            <span>Global Configuration</span>
          </div>
          <button
            type="button"
            class="w-full mt-1 text-left px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between"
            :class="
              activeView === 'config'
                ? 'bg-sky-500 text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
            "
            @click="activeView = 'config'"
          >
            <span>테마 & 기본값 (ADS_CONFIG)</span>
            <span
              class="px-1.5 py-0.5 text-[10px] rounded-md"
              :class="activeView === 'config' ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-slate-400'"
            >
              {{ system.palettes.length }}색
            </span>
          </button>
        </div>

        <!-- Dynamically Discovered UI Components -->
        <div>
          <div class="flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            <div class="flex items-center gap-2">
              <img :src="assets['icon-components']" alt="Components" class="w-3.5 h-3.5 rounded object-cover" />
              <span>UI Components</span>
            </div>
            <span>{{ filteredComponents.length }}</span>
          </div>
          <div class="mt-1 space-y-1 max-h-[38vh] lg:max-h-none overflow-y-auto pr-0.5">
            <button
              v-for="item in filteredComponents"
              :key="item.id"
              type="button"
              class="w-full text-left px-3 py-2 rounded-xl text-xs transition flex items-center justify-between gap-2"
              :class="
                activeView === 'workbench' && activeEntryId === item.id
                  ? 'bg-sky-500 text-white font-bold shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 font-medium'
              "
              @click="selectEntry(item.id)"
            >
              <div class="truncate">
                <div>{{ item.displayName }}</div>
                <div
                  class="text-[10px] truncate"
                  :class="activeView === 'workbench' && activeEntryId === item.id ? 'text-sky-100' : 'text-slate-400'"
                >
                  &lt;{{ item.kebabName }}&gt;
                </div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <span
                  v-if="item.usesPrimaryTheme"
                  title="Primary 테마 연동 컴포넌트"
                  class="w-2 h-2 rounded-full"
                  :style="{ backgroundColor: selectedPrimary ? getPaletteHex(selectedPrimary, 400) : '#38bdf8' }"
                />
                <span
                  class="px-1.5 py-0.5 text-[10px] rounded-md"
                  :class="
                    activeView === 'workbench' && activeEntryId === item.id
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-zinc-800 text-slate-500'
                  "
                >
                  {{ item.props.length }}
                </span>
              </div>
            </button>
          </div>
        </div>

        <!-- Dynamically Discovered Services & Directives -->
        <div>
          <div class="flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            <div class="flex items-center gap-2">
              <img :src="assets['icon-services']" alt="Services" class="w-3.5 h-3.5 rounded object-cover" />
              <span>Services & Directives</span>
            </div>
            <span>{{ filteredServices.length }}</span>
          </div>
          <div class="mt-1 space-y-1">
            <button
              v-for="item in filteredServices"
              :key="item.id"
              type="button"
              class="w-full text-left px-3 py-2 rounded-xl text-xs transition flex items-center justify-between gap-2"
              :class="
                activeView === 'workbench' && activeEntryId === item.id
                  ? 'bg-indigo-600 text-white font-bold shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 font-medium'
              "
              @click="selectEntry(item.id)"
            >
              <div class="truncate">
                <div>{{ item.displayName }}</div>
                <div
                  class="text-[10px] truncate"
                  :class="activeView === 'workbench' && activeEntryId === item.id ? 'text-indigo-100' : 'text-slate-400'"
                >
                  {{
                    item.companionService?.composableName
                      ? `${item.companionService.composableName}()`
                      : `v-${item.companionService?.directiveName}`
                  }}
                </div>
              </div>
              <span
                class="px-1.5 py-0.5 text-[10px] uppercase rounded-md font-bold"
                :class="
                  activeView === 'workbench' && activeEntryId === item.id
                    ? 'bg-white/20 text-white'
                    : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                "
              >
                {{ item.category }}
              </span>
            </button>
          </div>
        </div>
      </aside>

      <!-- Right Main Workspace -->
      <main class="lg:col-span-9 xl:col-span-10 space-y-6 min-w-0">
        <!-- VIEW A: GLOBAL THEME & DEFAULTS CONFIGURATOR -->
        <div v-if="activeView === 'config'" class="space-y-6">
          <!-- Theme Palette Configurator Card -->
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 shadow-sm space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <img :src="assets['icon-theme']" alt="Theme" class="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <h2 class="text-xl font-extrabold">
                    Primary 테마 팔레트 실시간 설정 (<code>theme.primary</code>)
                  </h2>
                  <p class="text-xs text-slate-500 dark:text-slate-400">
                    <code>src/theme.js</code>의 <code>PRIMARY_PALETTE_NAMES</code> ({{ system.palettes.length }}색상)와 <code>PRIMARY_SHADES</code>를 동적으로 불러와 전체 컴포넌트에 즉시 반영합니다.
                  </p>
                </div>
              </div>
              <ap-button type="dismiss" @click="resetGlobalConfig">
                전체 설정 초기화
              </ap-button>
            </div>

            <!-- Palette Grid -->
            <div class="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-2.5">
              <button
                type="button"
                class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between gap-2"
                :class="
                  selectedPrimary === undefined
                    ? 'border-sky-500 ring-2 ring-sky-500/30 bg-sky-500/5 font-bold'
                    : 'border-slate-200 dark:border-zinc-800 hover:border-slate-400'
                "
                @click="selectedPrimary = undefined"
              >
                <div class="flex items-center gap-1">
                  <span class="w-4 h-4 rounded-full bg-sky-500 inline-block" />
                  <span class="w-4 h-4 rounded-full bg-blue-500 inline-block -ml-1.5" />
                </div>
                <div class="text-xs truncate">unset (기존)</div>
              </button>

              <button
                v-for="palette in system.palettes"
                :key="palette"
                type="button"
                class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between gap-2"
                :class="
                  selectedPrimary === palette
                    ? 'border-slate-900 dark:border-white ring-2 ring-sky-500/40 bg-slate-50 dark:bg-zinc-800 font-bold'
                    : 'border-slate-200 dark:border-zinc-800 hover:border-slate-400'
                "
                @click="selectedPrimary = palette"
              >
                <div class="flex items-center gap-1">
                  <span
                    class="w-5 h-5 rounded-full shadow-inner border border-black/10"
                    :style="{ backgroundColor: getPaletteHex(palette, 500) }"
                  />
                  <span
                    class="w-3.5 h-3.5 rounded-full border border-black/10"
                    :style="{ backgroundColor: getPaletteHex(palette, 200) }"
                  />
                </div>
                <div class="text-xs capitalize truncate">{{ palette }}</div>
              </button>
            </div>

            <!-- Active Shade Tokens Visualization -->
            <div class="pt-2">
              <div class="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                생성된 CSS 채널 토큰 (<code>createPrimaryStyle('{{ selectedPrimary || 'undefined' }}')</code>):
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-2">
                <div
                  v-for="shade in system.shades"
                  :key="shade"
                  class="rounded-xl border border-slate-200 dark:border-zinc-800 overflow-hidden text-[11px]"
                >
                  <div
                    class="h-9 w-full"
                    :style="{
                      backgroundColor: selectedPrimary
                        ? getPaletteHex(selectedPrimary, shade)
                        : getPaletteHex('sky', shade),
                    }"
                  />
                  <div class="p-2 bg-slate-50 dark:bg-zinc-900/90">
                    <div class="font-bold">{{ shade }}</div>
                    <div class="text-[10px] text-slate-400 font-mono truncate">
                      {{ liveADSConfig.themeStyle[`--ap-primary-${shade}`] }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Live Multi-Component Theme Preview Strip -->
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-4">
              <div class="text-xs font-bold text-slate-500 dark:text-slate-400">
                Primary 테마 연동 컴포넌트 실시간 동시 미리보기:
              </div>
              <div class="flex flex-wrap items-center gap-3">
                <ap-button type="default">Default Button</ap-button>
                <ap-button type="default light">Default Light</ap-button>
                <ap-big-button type="default">Big Button Gradient</ap-big-button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                <ap-input placeholder="Primary Focus & Checkbox 테스트" />
                <ap-select
                  v-model="themePreviewSelect"
                  :options="{ a: '옵션 A (선택 강조 확인)', b: '옵션 B', c: '옵션 C' }"
                />
                <ap-date-picker v-model="themePreviewDate" />
              </div>
              <ap-alert type="default" icon="fas fa-palette">
                현재 선택된 Primary 팔레트(<strong>{{ selectedPrimary || 'unset (기본 sky/blue)' }}</strong>)가 모든 기본 컴포넌트에 즉시 적용됩니다.
              </ap-alert>
            </div>
          </div>

          <!-- Global Defaults (`DEFAULTS`) Dynamic Editor -->
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 shadow-sm space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 class="text-lg font-extrabold">
                  프로젝트 기본값 동적 설정 (<code>defaults.*</code>)
                </h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  <code>src/config.js</code>의 <code>DEFAULTS</code> 객체를 순회하여 생성된 편집기입니다. 값을 수정하면 모든 컴포넌트와 <code>useDialog()</code>·<code>useToast()</code> 서비스의 기본 문구/동작이 즉시 변경됩니다.
                </p>
              </div>
              <div class="flex items-center gap-2">
                <ap-button type="info light" @click="applyKoreanDefaultsPreset">
                  한국어 프리셋 일괄 적용
                </ap-button>
                <ap-button type="dismiss" @click="resetDefaultsOnly">
                  기본값(English) 복원
                </ap-button>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              <div
                v-for="(groupValues, groupName) in system.defaultsSchema"
                :key="groupName"
                class="rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 bg-slate-50/60 dark:bg-zinc-950/50 space-y-3"
              >
                <div class="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
                  <span class="font-extrabold text-sm text-sky-600 dark:text-sky-400">
                    defaults.{{ groupName }}
                  </span>
                  <span class="text-[11px] text-slate-400">
                    {{ Object.keys(groupValues).length }}개 항목
                  </span>
                </div>

                <div
                  v-for="(fallbackVal, keyName) in groupValues"
                  :key="keyName"
                  class="space-y-1"
                >
                  <div class="flex items-center justify-between text-xs">
                    <label class="font-semibold text-slate-700 dark:text-slate-300">
                      {{ keyName }}
                    </label>
                    <span class="text-[10px] font-mono text-slate-400">
                      기본: {{ JSON.stringify(fallbackVal) }}
                    </span>
                  </div>

                  <!-- Boolean default -->
                  <div v-if="typeof fallbackVal === 'boolean'" class="flex items-center gap-2">
                    <input
                      v-model="customDefaults[groupName][keyName]"
                      type="checkbox"
                      class="rounded text-sky-500 focus:ring-sky-500"
                    />
                    <span class="text-xs font-mono">{{ customDefaults[groupName][keyName] }}</span>
                  </div>

                  <!-- Number default -->
                  <input
                    v-else-if="typeof fallbackVal === 'number'"
                    v-model.number="customDefaults[groupName][keyName]"
                    type="number"
                    step="500"
                    class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />

                  <!-- Enum for confirmButtonType -->
                  <select
                    v-else-if="keyName === 'confirmButtonType'"
                    v-model="customDefaults[groupName][keyName]"
                    class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  >
                    <option
                      v-for="t in ['default', 'primary', 'success', 'info', 'warning', 'danger', 'dismiss']"
                      :key="t"
                      :value="t"
                    >
                      {{ t }}
                    </option>
                  </select>

                  <!-- String default -->
                  <input
                    v-else
                    v-model="customDefaults[groupName][keyName]"
                    type="text"
                    class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />
                </div>
              </div>
            </div>

            <!-- Live Generated app.use(ADS, options) Code -->
            <div class="rounded-2xl bg-slate-900 text-slate-100 p-4 border border-slate-800 space-y-2">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 text-xs font-bold text-sky-400">
                  <img :src="assets['icon-code']" alt="Code" class="w-4 h-4 rounded object-cover" />
                  <span>현재 전역 설정 설치 코드 (<code>main.js</code>)</span>
                </div>
                <button
                  type="button"
                  class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
                  @click="copyText(installConfigSnippet)"
                >
                  <img :src="assets['icon-copy']" alt="Copy" class="w-3.5 h-3.5 rounded object-cover" />
                  <span>코드 복사</span>
                </button>
              </div>
              <pre class="text-xs font-mono overflow-x-auto leading-relaxed">{{ installConfigSnippet }}</pre>
            </div>
          </div>
        </div>

        <!-- VIEW B: DYNAMIC COMPONENT / SERVICE / DIRECTIVE WORKBENCH -->
        <div v-else-if="activeEntry" class="space-y-6">
          <!-- Component Title & Metadata Header -->
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3.5 min-w-0">
              <img
                :src="
                  activeEntry.category === 'component'
                    ? assets['icon-components']
                    : assets['icon-services']
                "
                :alt="activeEntry.displayName"
                class="w-11 h-11 rounded-2xl object-cover shadow-sm border border-slate-200 dark:border-zinc-700"
              />
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-2xl font-extrabold tracking-tight">
                    {{ activeEntry.displayName }}
                  </h2>
                  <code class="px-2 py-0.5 text-xs font-mono rounded-lg bg-slate-100 dark:bg-zinc-800 text-sky-600 dark:text-sky-400 border border-slate-200 dark:border-zinc-700">
                    {{
                      activeEntry.category === 'component'
                        ? `<${activeEntry.kebabName}>`
                        : activeEntry.companionService?.composableName
                          ? `${activeEntry.companionService.composableName}()`
                          : `v-${activeEntry.companionService?.directiveName}`
                    }}
                  </code>
                  <span class="px-2 py-0.5 text-[11px] font-mono rounded-md bg-slate-100 dark:bg-zinc-800 text-slate-500">
                    {{ activeEntry.filePath }}
                  </span>
                </div>

                <!-- Dynamic Capability Badges -->
                <div class="flex flex-wrap items-center gap-2 mt-1.5 text-[11px]">
                  <span
                    v-if="activeEntry.usesPrimaryTheme"
                    class="px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold border border-sky-500/20"
                  >
                    Primary 테마 연동 ({{ selectedPrimary || 'default' }})
                  </span>
                  <span
                    v-if="activeEntry.usesADSConfig"
                    class="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20"
                  >
                    ADS_CONFIG 프로젝트 기본값 연동
                  </span>
                  <span class="text-slate-400">
                    Props {{ activeEntry.props.length }}개 · Slots {{ activeEntry.slots.length }}개 · Emits {{ activeEntry.emits.length }}개
                  </span>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-zinc-700 transition"
                @click="resetActiveEntryState"
              >
                <img :src="assets['icon-reset']" alt="Reset" class="w-4 h-4 rounded object-cover" />
                <span>옵션 초기화</span>
              </button>
            </div>
          </div>

          <!-- Interactive 2-Column Split: Live Sandbox (Left 7 cols) + Dynamic Options Controller (Right 5 cols) -->
          <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <!-- Left Column: Live Preview Canvas + Exposed Methods + Event Log + Code Generator -->
            <div class="xl:col-span-7 space-y-6 min-w-0">
              <!-- 1. Interactive Preview Stage Card -->
              <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm overflow-visible">
                <!-- Stage Toolbar -->
                <div class="px-5 py-3 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <img :src="assets['icon-playground']" alt="Stage" class="w-4 h-4 rounded object-cover" />
                    <span class="text-xs font-bold uppercase tracking-wider text-slate-500">
                      실시간 인터랙티브 샌드박스 (Live Preview)
                    </span>
                  </div>

                  <!-- Canvas Background Switcher -->
                  <div class="flex items-center gap-1 text-[11px]">
                    <span class="text-slate-400 mr-1">배경:</span>
                    <button
                      v-for="bg in ['auto', 'light', 'dark']"
                      :key="bg"
                      type="button"
                      class="px-2 py-0.5 rounded-md font-semibold capitalize border transition"
                      :class="
                        stageBg === bg
                          ? 'bg-sky-500 text-white border-sky-500'
                          : 'bg-slate-50 dark:bg-zinc-800 text-slate-500 border-slate-200 dark:border-zinc-700'
                      "
                      @click="stageBg = bg"
                    >
                      {{ bg }}
                    </button>
                  </div>
                </div>

                <!-- Live Render Canvas -->
                <div
                  class="p-6 sm:p-8 min-h-[220px] flex items-center justify-center rounded-b-2xl transition-colors"
                  :class="{
                    'bg-slate-50/60 dark:bg-zinc-950/60': stageBg === 'auto',
                    'bg-white text-slate-900': stageBg === 'light',
                    'bg-zinc-950 text-white': stageBg === 'dark',
                  }"
                >
                  <DynamicPreview
                    :key="`${activeEntry.id}-${configVersionKey}`"
                    ref="dynamicPreviewRef"
                    :entry="activeEntry"
                    :resolved-props="resolvedActiveProps"
                    :slot-values="activeState.slotValues"
                    :slot-enabled="activeState.slotEnabled"
                    :toast-duration="toastDurationOverride"
                    :sample-avatar="assets['sample-avatar']"
                    :interactive="true"
                    @update-prop="handleUpdatePropFromPreview"
                    @event-logged="appendEventLog"
                  />
                </div>

                <!-- Live Reactive v-model State Bar -->
                <div
                  v-if="activeEntry.vModels.length > 0"
                  class="px-5 py-3 border-t border-slate-200 dark:border-zinc-800 bg-slate-50/90 dark:bg-zinc-900/90 rounded-b-2xl flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div class="flex flex-wrap items-center gap-3">
                    <span class="font-bold text-slate-500">실시간 양방향 바인딩 상태:</span>
                    <div
                      v-for="vm in activeEntry.vModels"
                      :key="vm.prop"
                      class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 font-mono"
                    >
                      <span class="text-sky-600 dark:text-sky-400 font-semibold">{{ vm.directive }}</span>
                      <span>=</span>
                      <span class="text-emerald-600 dark:text-emerald-400">
                        {{ formatModelValueDisplay(activeState.propValues[vm.prop]) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 2. Exposed Component Methods (`defineExpose`) Runner -->
              <div
                v-if="callableExposedMethods.length > 0"
                class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-3"
              >
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-sm font-extrabold">
                      컴포넌트 노출 메서드 실행기 (<code>defineExpose</code>)
                    </h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">
                      컴포넌트 코드의 <code>defineExpose</code>에서 자동 감지된 메서드입니다. 클릭하면 상단 인스턴스에서 즉시 호출합니다.
                    </p>
                  </div>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="methodName in callableExposedMethods"
                    :key="methodName"
                    type="button"
                    class="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-slate-100 dark:bg-zinc-800 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 transition border border-slate-200 dark:border-zinc-700"
                    @click="dynamicPreviewRef?.callExposedMethod(methodName)"
                  >
                    ref.{{ methodName }}()
                  </button>
                </div>
              </div>

              <!-- 3. Live Code Snippet Generator -->
              <div class="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-sm overflow-hidden">
                <div class="px-5 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <img :src="assets['icon-code']" alt="Code" class="w-4 h-4 rounded object-cover" />
                    <span class="text-xs font-bold text-sky-400">
                      실시간 옵션 기반 코드 생성기
                    </span>
                  </div>

                  <div class="flex items-center gap-1.5">
                    <button
                      v-for="tab in ['html', 'pug']"
                      :key="tab"
                      type="button"
                      class="px-2.5 py-1 rounded-lg text-xs font-semibold uppercase transition"
                      :class="
                        codeFormat === tab
                          ? 'bg-sky-500 text-white'
                          : 'bg-white/5 text-slate-400 hover:bg-white/10'
                      "
                      @click="codeFormat = tab"
                    >
                      {{ tab }}
                    </button>
                    <button
                      type="button"
                      class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition ml-1"
                      @click="copyText(displayedCode)"
                    >
                      <img :src="assets['icon-copy']" alt="Copy" class="w-3.5 h-3.5 rounded object-cover" />
                      <span>복사</span>
                    </button>
                  </div>
                </div>
                <pre class="p-5 text-xs font-mono overflow-x-auto max-h-80 leading-relaxed">{{ displayedCode }}</pre>
              </div>

              <!-- 4. Live Event Log Console -->
              <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-3">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <h3 class="text-sm font-extrabold">
                      실시간 이벤트 & 액션 로그 ({{ eventLogs.length }})
                    </h3>
                  </div>
                  <button
                    type="button"
                    class="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white"
                    @click="eventLogs = []"
                  >
                    <img :src="assets['icon-reset']" alt="Clear" class="w-3.5 h-3.5 rounded object-cover" />
                    <span>로그 비우기</span>
                  </button>
                </div>

                <div
                  v-if="eventLogs.length === 0"
                  class="text-xs text-slate-400 py-4 text-center border border-dashed border-slate-200 dark:border-zinc-800 rounded-xl"
                >
                  샌드박스의 컴포넌트를 클릭하거나 값을 변경하면 발생한 이벤트(<code>{{ activeEntry.emits.join(', ') || 'click' }}</code>)가 이곳에 실시간 기록됩니다.
                </div>
                <div v-else class="space-y-1.5 max-h-48 overflow-y-auto font-mono text-xs">
                  <div
                    v-for="(log, idx) in eventLogs"
                    :key="idx"
                    class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200/80 dark:border-zinc-800 flex items-start justify-between gap-3"
                  >
                    <div class="min-w-0">
                      <span class="text-sky-600 dark:text-sky-400 font-bold">[{{ log.component }}]</span>
                      <span class="text-emerald-600 dark:text-emerald-400 font-semibold ml-1.5">@{{ log.event }}</span>
                      <span class="text-slate-600 dark:text-slate-300 ml-2 break-all">
                        {{ JSON.stringify(log.payload) }}
                      </span>
                    </div>
                    <span class="text-[10px] text-slate-400 shrink-0">{{ log.timestamp }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Column: Dynamic Options & Slots Control Panel -->
            <div class="xl:col-span-5 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-5">
              <div class="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-zinc-800 pb-3">
                <div class="flex items-center gap-2.5">
                  <img :src="assets['icon-playground']" alt="Options" class="w-6 h-6 rounded-lg object-cover" />
                  <div>
                    <h3 class="text-base font-extrabold">
                      사용 가능 옵션 컨트롤러 ({{ editableProps.length }} Props)
                    </h3>
                    <p class="text-[11px] text-slate-500 dark:text-slate-400">
                      옵션을 변경하면 좌측 결과물과 코드가 실시간으로 업데이트됩니다.
                    </p>
                  </div>
                </div>
              </div>

              <!-- Option Filter Input -->
              <div v-if="editableProps.length > 5" class="relative">
                <img
                  :src="assets['icon-search']"
                  alt="Search options"
                  class="w-3.5 h-3.5 rounded object-cover absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  v-model="propFilterQuery"
                  type="text"
                  placeholder="옵션(Prop) 이름 필터링..."
                  class="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800"
                />
              </div>

              <!-- Special Service Option: Toast Duration (from ToastService.js) -->
              <div
                v-if="activeEntry.id === 'ap-toast'"
                class="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-2"
              >
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-amber-600 dark:text-amber-400">
                    options.duration (ToastService 옵션)
                  </span>
                  <span class="text-[11px] font-mono text-slate-400">
                    ADS_CONFIG 기본: {{ customDefaults.toast.duration }}ms (0 = 자동종료 해제)
                  </span>
                </div>
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="toastDurationOverride"
                    type="number"
                    step="500"
                    :placeholder="`기본값 (${customDefaults.toast.duration})`"
                    class="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                  />
                  <button
                    type="button"
                    class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-600 border border-amber-500/30 shrink-0"
                    @click="toastDurationOverride = 0"
                  >
                    0 (영구 유지)
                  </button>
                </div>
              </div>

              <!-- Dynamically Generated Controls for Every Prop -->
              <div class="space-y-4 max-h-[680px] overflow-y-auto pr-1">
                <div
                  v-for="prop in filteredEditableProps"
                  :key="prop.name"
                  class="p-3.5 rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950/40 space-y-2.5"
                >
                  <!-- Prop Header: Name, Types, Required, Global Config Badge -->
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <div class="flex items-center gap-1.5">
                      <span class="font-bold text-xs font-mono text-slate-900 dark:text-white">
                        {{ prop.name }}
                      </span>
                      <span
                        v-for="t in prop.types"
                        :key="t"
                        class="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-200/80 dark:bg-zinc-800 text-slate-600 dark:text-slate-300"
                      >
                        {{ t }}
                      </span>
                      <span
                        v-if="prop.required"
                        class="px-1.5 py-0.5 text-[10px] font-bold rounded bg-rose-500/15 text-rose-600 dark:text-rose-400"
                      >
                        required
                      </span>
                    </div>

                    <span
                      v-if="prop.configBinding"
                      class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                      :title="`미지정(undefined) 시 전역 ${prop.configBinding.path} 값을 사용합니다.`"
                    >
                      {{ prop.configBinding.path }}
                    </span>
                    <span
                      v-else-if="prop.defaultValue !== undefined"
                      class="text-[10px] font-mono text-slate-400"
                    >
                      기본: {{ JSON.stringify(prop.defaultValue) }}
                    </span>
                  </div>

                  <!-- CONTROL KIND 1: ENUM PILLS + MODIFIERS -->
                  <div v-if="prop.controlKind === 'enum'" class="space-y-2">
                    <div class="flex flex-wrap gap-1.5">
                      <button
                        v-for="opt in getBaseEnumOptions(prop)"
                        :key="opt"
                        type="button"
                        class="px-2.5 py-1 rounded-lg text-xs font-mono transition border"
                        :class="
                          activeState.propValues[prop.name] === opt
                            ? 'bg-sky-500 text-white border-sky-500 font-bold shadow-sm'
                            : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-zinc-700 hover:border-sky-400'
                        "
                        @click="selectEnumProp(prop, opt)"
                      >
                        {{ opt }}
                      </button>
                    </div>

                    <!-- Style Modifiers (e.g. light, small, gray) discovered from CSS -->
                    <div
                      v-if="prop.supportsModifiers && prop.modifiers.length > 0"
                      class="pt-1.5 border-t border-slate-200/70 dark:border-zinc-800 flex flex-wrap items-center gap-2"
                    >
                      <span class="text-[11px] text-slate-400 font-medium">
                        조합 가능한 모디파이어:
                      </span>
                      <button
                        v-for="mod in prop.modifiers"
                        :key="mod"
                        type="button"
                        class="px-2 py-0.5 rounded-md text-[11px] font-mono border transition"
                        :class="
                          (activeState.activeModifiers[prop.name] || []).includes(mod)
                            ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                            : 'bg-white dark:bg-zinc-900 text-slate-500 border-slate-200 dark:border-zinc-700'
                        "
                        @click="togglePropModifier(prop.name, mod)"
                      >
                        + {{ mod }}
                      </button>
                    </div>
                  </div>

                  <!-- CONTROL KIND 2: BOOLEAN SWITCH -->
                  <div v-else-if="prop.controlKind === 'boolean'" class="flex items-center justify-between">
                    <span class="text-xs text-slate-500">
                      현재 상태: <strong class="font-mono">{{ Boolean(activeState.propValues[prop.name]) }}</strong>
                    </span>
                    <button
                      type="button"
                      role="switch"
                      :aria-checked="Boolean(activeState.propValues[prop.name])"
                      class="relative inline-flex h-6 w-11 items-center rounded-full transition"
                      :class="
                        activeState.propValues[prop.name]
                          ? 'bg-sky-500'
                          : 'bg-slate-300 dark:bg-zinc-700'
                      "
                      @click="activeState.propValues[prop.name] = !activeState.propValues[prop.name]"
                    >
                      <span
                        class="inline-block h-4 w-4 transform rounded-full bg-white transition"
                        :class="activeState.propValues[prop.name] ? 'translate-x-6' : 'translate-x-1'"
                      />
                    </button>
                  </div>

                  <!-- CONTROL KIND 3: NUMBER INPUT -->
                  <div v-else-if="prop.controlKind === 'number'" class="flex items-center gap-2">
                    <input
                      v-model.number="activeState.propValues[prop.name]"
                      type="number"
                      class="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono"
                    />
                    <button
                      type="button"
                      class="px-2 py-1 text-xs rounded border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                      @click="activeState.propValues[prop.name] = undefined"
                    >
                      해제
                    </button>
                  </div>

                  <!-- CONTROL KIND 4: DATE INPUT & PRESETS -->
                  <div v-else-if="prop.controlKind === 'date'" class="space-y-2">
                    <input
                      :value="formatDateForInput(activeState.propValues[prop.name])"
                      type="date"
                      class="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono"
                      @input="onDateControlInput(prop.name, $event.target.value)"
                    />
                    <div class="flex flex-wrap gap-1.5 text-[11px]">
                      <button
                        type="button"
                        class="px-2 py-0.5 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700"
                        @click="activeState.propValues[prop.name] = new Date()"
                      >
                        오늘
                      </button>
                      <button
                        type="button"
                        class="px-2 py-0.5 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700"
                        @click="activeState.propValues[prop.name] = new Date(2026, 0, 1)"
                      >
                        2026-01-01
                      </button>
                      <button
                        type="button"
                        class="px-2 py-0.5 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700"
                        @click="activeState.propValues[prop.name] = new Date(2026, 11, 31)"
                      >
                        2026-12-31
                      </button>
                      <button
                        type="button"
                        class="px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 border border-rose-500/20"
                        @click="activeState.propValues[prop.name] = null"
                      >
                        null (비우기)
                      </button>
                    </div>
                  </div>

                  <!-- CONTROL KIND 5: JSON OBJECT / ARRAY EDITOR -->
                  <div v-else-if="prop.controlKind === 'json'" class="space-y-1.5">
                    <div
                      v-if="prop.itemSchema.length > 0"
                      class="text-[11px] text-slate-500 dark:text-slate-400"
                    >
                      감지된 아이템 속성:
                      <code class="text-sky-600 dark:text-sky-400">{{ prop.itemSchema.join(', ') }}</code>
                    </div>
                    <textarea
                      v-model="activeState.jsonTextMap[prop.name]"
                      rows="5"
                      class="w-full p-2.5 text-xs font-mono rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      placeholder="JSON 형식으로 입력..."
                      @input="onJsonControlInput(prop.name)"
                    />
                    <div
                      v-if="jsonErrors[prop.name]"
                      class="text-[11px] text-rose-500 font-medium"
                    >
                      JSON 구문 오류: {{ jsonErrors[prop.name] }}
                    </div>
                  </div>

                  <!-- CONTROL KIND 6: TEXT / STRING INPUT -->
                  <div v-else class="space-y-2">
                    <div class="flex items-center gap-1.5">
                      <input
                        v-model="activeState.propValues[prop.name]"
                        type="text"
                        :placeholder="
                          prop.configBinding
                            ? `전역 기본값 사용 중: ${customDefaults[prop.configBinding.group][prop.configBinding.key]}`
                            : '값 입력...'
                        "
                        class="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      />
                      <button
                        v-if="prop.configBinding && activeState.propValues[prop.name] !== undefined"
                        type="button"
                        class="px-2 py-1.5 text-[11px] rounded-lg bg-slate-200 dark:bg-zinc-800 shrink-0"
                        title="개별 재정의를 해제하고 전역 ADS_CONFIG 기본값을 사용합니다"
                        @click="activeState.propValues[prop.name] = undefined"
                      >
                        기본값 사용
                      </button>
                    </div>

                    <!-- Quick Icon Presets for `icon` prop on Alert/Input -->
                    <div
                      v-if="prop.name === 'icon' && activeEntry.id !== 'ap-select'"
                      class="flex flex-wrap gap-1 text-[11px]"
                    >
                      <button
                        v-for="ic in ['fas fa-bolt', 'fas fa-search', 'fas fa-check-circle', 'fas fa-exclamation-triangle']"
                        :key="ic"
                        type="button"
                        class="px-2 py-0.5 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 font-mono"
                        @click="activeState.propValues[prop.name] = ic"
                      >
                        {{ ic.replace('fas fa-', '') }}
                      </button>
                      <button
                        type="button"
                        class="px-2 py-0.5 rounded bg-rose-500/10 text-rose-600"
                        @click="activeState.propValues[prop.name] = undefined"
                      >
                        아이콘 없음
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Dynamic Slots Control Section -->
                <div
                  v-if="activeEntry.slots.length > 0 && activeEntry.id !== 'ap-table'"
                  class="pt-4 border-t border-slate-200 dark:border-zinc-800 space-y-3"
                >
                  <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    동적 감지된 슬롯 ({{ activeEntry.slots.length }} Slots)
                  </div>
                  <div
                    v-for="slot in activeEntry.slots"
                    :key="slot.name"
                    class="p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-950/40 space-y-2"
                  >
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        #{{ slot.name }}
                      </span>
                      <label class="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                        <input
                          v-model="activeState.slotEnabled[slot.name]"
                          type="checkbox"
                          class="rounded text-sky-500"
                        />
                        <span>활성화</span>
                      </label>
                    </div>
                    <input
                      v-if="activeState.slotEnabled[slot.name]"
                      v-model="activeState.slotValues[slot.name]"
                      type="text"
                      class="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Dynamic Variant Matrix Gallery -->
          <div
            v-if="activeVariantGroups.length > 0 && activeEntry.category === 'component' && activeEntry.id !== 'ap-modal'"
            class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 shadow-sm space-y-6"
          >
            <div>
              <h3 class="text-lg font-extrabold">
                자동 생성된 옵션 조합 갤러리 (Dynamic Variant Matrix)
              </h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">
                컴포넌트 정의에서 추출한 Enum 값과 모디파이어 조합을 자동으로 나열합니다. 원하는 결과물 카드를 클릭하면 상단 샌드박스에 즉시 적용됩니다.
              </p>
            </div>

            <div
              v-for="group in activeVariantGroups"
              :key="group.id"
              class="space-y-3"
            >
              <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 dark:border-zinc-800 pb-2">
                <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {{ group.title }}
                </h4>
                <span class="text-xs text-slate-400">{{ group.description }}</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                <div
                  v-for="(variant, vIdx) in group.items"
                  :key="vIdx"
                  class="group rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 bg-slate-50/50 dark:bg-zinc-950/40 hover:border-sky-500/60 transition flex flex-col justify-between gap-4"
                >
                  <div class="flex items-center justify-between gap-2">
                    <code class="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400 truncate">
                      {{ variant.label }}
                    </code>
                    <button
                      type="button"
                      class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 opacity-80 group-hover:opacity-100 hover:bg-sky-500 hover:text-white transition shrink-0"
                      @click="applyVariantToSandbox(group.propName, variant)"
                    >
                      샌드박스 적용
                    </button>
                  </div>

                  <div class="py-2 flex items-center justify-center min-h-[56px]">
                    <DynamicPreview
                      :entry="activeEntry"
                      :resolved-props="buildVariantProps(group.propName, variant)"
                      :slot-values="activeState.slotValues"
                      :slot-enabled="activeState.slotEnabled"
                      :sample-avatar="assets['sample-avatar']"
                      :interactive="false"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Dynamic API Reference Specification Table -->
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 shadow-sm space-y-4">
            <div class="flex items-center gap-2.5">
              <img :src="assets['icon-code']" alt="API" class="w-6 h-6 rounded-lg object-cover" />
              <div>
                <h3 class="text-lg font-extrabold">
                  자동 추출 API 명세표 ({{ activeEntry.displayName }})
                </h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  런타임 컴포넌트 객체와 소스코드 분석을 통해 동적으로 생성된 API 레퍼런스입니다.
                </p>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="border-b border-slate-200 dark:border-zinc-800 text-slate-500 uppercase">
                    <th class="py-2.5 px-3">Prop 이름</th>
                    <th class="py-2.5 px-3">타입</th>
                    <th class="py-2.5 px-3">기본값 / ADS_CONFIG 연동</th>
                    <th class="py-2.5 px-3">허용 옵션 (Validator / 분기)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200/70 dark:divide-zinc-800 font-mono">
                  <tr v-for="prop in activeEntry.props" :key="prop.name">
                    <td class="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                      {{ prop.name }}
                      <span v-if="prop.required" class="text-rose-500 ml-1">*</span>
                    </td>
                    <td class="py-2.5 px-3 text-sky-600 dark:text-sky-400">
                      {{ prop.types.join(' | ') }}
                    </td>
                    <td class="py-2.5 px-3">
                      <span v-if="prop.configBinding" class="text-emerald-600 dark:text-emerald-400">
                        {{ prop.configBinding.path }} ({{ JSON.stringify(prop.defaultValue) }})
                      </span>
                      <span v-else class="text-slate-500">
                        {{ prop.defaultValue !== undefined ? JSON.stringify(prop.defaultValue) : '-' }}
                      </span>
                    </td>
                    <td class="py-2.5 px-3">
                      <div v-if="prop.enumOptions.length > 0" class="flex flex-wrap gap-1">
                        <span
                          v-for="opt in prop.enumOptions"
                          :key="opt"
                          class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-[11px]"
                        >
                          '{{ opt }}'
                        </span>
                        <span
                          v-for="mod in prop.modifiers"
                          :key="mod"
                          class="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px]"
                        >
                          + '{{ mod }}'
                        </span>
                      </div>
                      <span v-else-if="prop.itemSchema.length > 0" class="text-slate-500">
                        Array&lt;{ {{ prop.itemSchema.join(', ') }} }&gt;
                      </span>
                      <span v-else class="text-slate-400">-</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, provide, reactive, ref } from 'vue'
import colors from 'tailwindcss/colors'
import pkg from '../package.json'
import { ADS_CONFIG_KEY, DEFAULTS, _useADSCurrentApp } from './config.js'
import { createPrimaryStyle } from './theme.js'
import { useToast } from './main.module.js'
import { discoverDesignSystem } from './demo/introspector.js'
import {
  composeResolvedProps,
  generateCodeSnippet,
  generateVariantGroups,
  synthesizeInitialState,
} from './demo/synthesizer.js'
import DynamicPreview from './demo/DynamicPreview.vue'

defineOptions({ name: 'App' })

// 1. Dynamically load all generated image assets from src/assets/demo/
const rawAssetModules = import.meta.glob('./assets/demo/*.jpg', {
  eager: true,
  import: 'default',
})
const assets = Object.fromEntries(
  Object.entries(rawAssetModules).map(([path, url]) => {
    const fileName = path.split('/').pop().replace(/\.jpg$/, '')
    return [fileName, url]
  })
)

const pkgName = pkg.name
const pkgVersion = pkg.version
const toast = useToast()
const currentApp = _useADSCurrentApp()

// 2. Dynamically introspect all components, services, directives, props, slots, emits
const system = discoverDesignSystem()

const componentEntries = computed(() =>
  system.entries.filter(e => e.category === 'component')
)
const serviceAndDirectiveEntries = computed(() =>
  system.entries.filter(e => e.category !== 'component')
)

// 3. Live Reactive ADS_CONFIG (Primary Theme + Project Defaults)
const selectedPrimary = ref(undefined)
const customDefaults = reactive(
  Object.fromEntries(
    Object.entries(DEFAULTS).map(([group, values]) => [group, { ...values }])
  )
)

const computedDefaultOverrides = computed(() => {
  const overrides = {}
  for (const [group, values] of Object.entries(DEFAULTS)) {
    overrides[group] = {}
    for (const [key, fallbackVal] of Object.entries(values)) {
      if (customDefaults[group][key] !== fallbackVal) {
        overrides[group][key] = customDefaults[group][key]
      }
    }
  }
  return overrides
})

const modifiedDefaultsCount = computed(() => {
  let count = selectedPrimary.value ? 1 : 0
  for (const group of Object.values(computedDefaultOverrides.value)) {
    count += Object.keys(group).length
  }
  return count
})

const liveADSConfig = reactive({
  defaults: customDefaults,
  defaultOverrides: computed(() => computedDefaultOverrides.value),
  themeStyle: computed(() => createPrimaryStyle(selectedPrimary.value)),
})

provide(ADS_CONFIG_KEY, liveADSConfig)
if (currentApp?._context?.provides) {
  currentApp._context.provides[ADS_CONFIG_KEY] = liveADSConfig
}

const configVersionKey = computed(() => JSON.stringify(customDefaults))

const getPaletteHex = (palette, shade = 500) => {
  return colors?.[palette]?.[shade] || '#0ea5e9'
}

const applyKoreanDefaultsPreset = () => {
  Object.assign(customDefaults.dialog, {
    confirmText: '확인',
    dismissText: '취소',
    confirmButtonType: 'default',
    canCancel: true,
    canConfirm: true,
  })
  Object.assign(customDefaults.select, {
    placeholder: '옵션을 선택하세요',
    searchPlaceholder: '검색어를 입력하세요',
    noSearchResultText: '검색 결과가 없습니다',
  })
  Object.assign(customDefaults.input, {
    selectText: '파일 선택',
    dragText: '파일을 이곳에 끌어놓거나 클릭하여 선택하세요',
  })
  Object.assign(customDefaults.table, {
    prevText: '이전',
    nextText: '다음',
  })
  Object.assign(customDefaults.datePicker, {
    placeholder: '날짜 선택',
    todayText: '오늘',
    clearText: '초기화',
    selectTimeText: '시간 선택',
  })
  Object.assign(customDefaults.modal, {
    dismissText: '닫기',
  })
  toast.success('한국어 기본값 프리셋이 전체 컴포넌트에 적용되었습니다.')
}

const resetDefaultsOnly = () => {
  for (const [group, values] of Object.entries(DEFAULTS)) {
    Object.assign(customDefaults[group], values)
  }
  toast.show('프로젝트 기본값이 초기 상태(English)로 복원되었습니다.')
}

const resetGlobalConfig = () => {
  selectedPrimary.value = undefined
  resetDefaultsOnly()
}

const installConfigSnippet = computed(() => {
  const cfg = {}
  if (selectedPrimary.value) {
    cfg.theme = { primary: selectedPrimary.value }
  }
  const nonEmptyGroups = Object.entries(computedDefaultOverrides.value).filter(
    ([, grp]) => Object.keys(grp).length > 0
  )
  if (nonEmptyGroups.length > 0) {
    cfg.defaults = Object.fromEntries(nonEmptyGroups)
  }
  const argStr =
    Object.keys(cfg).length > 0 ? `, ${JSON.stringify(cfg, null, 2)}` : ''
  return `import { createApp } from 'vue'\nimport ADS from '@baw-appie/designsystem'\nimport App from './App.vue'\n\nconst app = createApp(App)\napp.use(ADS${argStr})\napp.mount('#app')`
})

// Theme preview strip models
const themePreviewSelect = ref('a')
const themePreviewDate = ref(new Date(2026, 9, 23))

// 4. Explorer & Workbench State
const activeView = ref('workbench')
const sidebarQuery = ref('')
const propFilterQuery = ref('')
const stageBg = ref('auto')
const codeFormat = ref('html')
const activeEntryId = ref(system.entries[0]?.id || 'ap-button')
const dynamicPreviewRef = ref(null)
const toastDurationOverride = ref(undefined)
const eventLogs = ref([])
const jsonErrors = reactive({})

// Per-component reactive playground state cache (synthesized dynamically on demand)
const stateByEntryId = reactive({})
for (const entry of system.entries) {
  stateByEntryId[entry.id] = synthesizeInitialState(entry, customDefaults)
}

const filteredComponents = computed(() => {
  const q = sidebarQuery.value.trim().toLowerCase()
  if (!q) return componentEntries.value
  return componentEntries.value.filter(
    e =>
      e.displayName.toLowerCase().includes(q) ||
      e.kebabName.toLowerCase().includes(q) ||
      e.props.some(p => p.name.toLowerCase().includes(q))
  )
})

const filteredServices = computed(() => {
  const q = sidebarQuery.value.trim().toLowerCase()
  if (!q) return serviceAndDirectiveEntries.value
  return serviceAndDirectiveEntries.value.filter(
    e =>
      e.displayName.toLowerCase().includes(q) ||
      e.kebabName.toLowerCase().includes(q) ||
      e.props.some(p => p.name.toLowerCase().includes(q))
  )
})

const activeEntry = computed(() =>
  system.entries.find(e => e.id === activeEntryId.value)
)

const activeState = computed(() => stateByEntryId[activeEntryId.value])

const selectEntry = (id) => {
  activeEntryId.value = id
  activeView.value = 'workbench'
  propFilterQuery.value = ''
}

const editableProps = computed(() => {
  if (!activeEntry.value) return []
  return activeEntry.value.props.filter(
    p => !['el', 'formDataBus', 'onCancel', 'onConfirm', 'handler', 'value', 'paginatedData'].includes(p.name)
  )
})

const filteredEditableProps = computed(() => {
  const q = propFilterQuery.value.trim().toLowerCase()
  if (!q) return editableProps.value
  return editableProps.value.filter(p => p.name.toLowerCase().includes(q))
})

const resolvedActiveProps = computed(() => {
  if (!activeEntry.value || !activeState.value) return {}
  return composeResolvedProps(
    activeEntry.value,
    activeState.value.propValues,
    activeState.value.activeModifiers
  )
})

const callableExposedMethods = computed(() => {
  if (!activeEntry.value) return []
  const nonZeroArgInternal = new Set([
    'updateValue',
    'fileDrop',
    'fileUpdate',
    'handleClick',
    'iconErrorIndex',
    'handleKeydown',
    'isSelected',
    'select',
    'appendSubscriber',
    'selectDate',
    'isToday',
    'isDisabled',
    'handleClickOutside',
    'setHour',
    'setMinute',
    'setPeriod',
    'init',
    'text',
    'action',
    'type',
    'handler',
    'selectPlaceholder',
    'rem2px',
  ])
  return activeEntry.value.exposed.filter(m => !nonZeroArgInternal.has(m))
})

const activeVariantGroups = computed(() => {
  if (!activeEntry.value) return []
  return generateVariantGroups(activeEntry.value)
})

const displayedCode = computed(() => {
  if (!activeEntry.value || !activeState.value) return ''
  return generateCodeSnippet(
    activeEntry.value,
    activeState.value.propValues,
    activeState.value.activeModifiers,
    activeState.value.slotValues,
    activeState.value.slotEnabled,
    codeFormat.value
  )
})

const getBaseEnumOptions = (prop) => {
  if (!prop.supportsModifiers) return prop.enumOptions
  return prop.enumOptions.filter(o => !prop.modifiers.includes(o))
}

const selectEnumProp = (prop, optionValue) => {
  activeState.value.propValues[prop.name] = optionValue
  // Adjust modelValue type when switching ApInput inputType
  if (activeEntry.value.id === 'ap-input' && prop.name === 'inputType') {
    if (optionValue === 'checkbox') {
      activeState.value.propValues.modelValue = true
    } else if (optionValue === 'radio') {
      activeState.value.propValues.modelValue = 'option_a'
      activeState.value.propValues.radioValue = 'option_a'
    } else if (optionValue === 'file' || optionValue === 'filearea') {
      activeState.value.propValues.modelValue = null
    } else if (typeof activeState.value.propValues.modelValue !== 'string') {
      activeState.value.propValues.modelValue = 'Appie Design System'
    }
  }
}

const togglePropModifier = (propName, modifier) => {
  const list = activeState.value.activeModifiers[propName] || []
  const idx = list.indexOf(modifier)
  if (idx === -1) list.push(modifier)
  else list.splice(idx, 1)
  activeState.value.activeModifiers[propName] = [...list]
}

const onJsonControlInput = (propName) => {
  const raw = activeState.value.jsonTextMap[propName]
  try {
    const parsed = JSON.parse(raw)
    activeState.value.propValues[propName] = parsed
    delete jsonErrors[propName]
  } catch (err) {
    jsonErrors[propName] = err.message
  }
}

const formatDateForInput = (val) => {
  if (!val) return ''
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return ''
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

const onDateControlInput = (propName, str) => {
  if (!str) {
    activeState.value.propValues[propName] = null
    return
  }
  const [y, m, d] = str.split('-').map(Number)
  activeState.value.propValues[propName] = new Date(y, m - 1, d)
}

const handleUpdatePropFromPreview = ({ prop, value }) => {
  if (!activeState.value) return
  activeState.value.propValues[prop] = value
}

const appendEventLog = (entry) => {
  eventLogs.value.unshift(entry)
  if (eventLogs.value.length > 40) eventLogs.value.pop()
}

const resetActiveEntryState = () => {
  if (!activeEntry.value) return
  stateByEntryId[activeEntry.value.id] = synthesizeInitialState(
    activeEntry.value,
    customDefaults
  )
  toastDurationOverride.value = undefined
  toast.show(`${activeEntry.value.displayName} 옵션이 초기화되었습니다.`)
}

const buildVariantProps = (propName, variant) => {
  const baseProps = {
    ...activeState.value.propValues,
    ...variant.patch,
  }
  const modMap = {
    ...activeState.value.activeModifiers,
    ...(propName !== 'boolean' ? { [propName]: variant.modifiers || [] } : {}),
  }
  if (activeEntry.value.id === 'ap-input' && variant.patch.inputType === 'checkbox') {
    baseProps.modelValue = true
  }
  return composeResolvedProps(activeEntry.value, baseProps, modMap)
}

const applyVariantToSandbox = (propName, variant) => {
  Object.assign(activeState.value.propValues, variant.patch)
  if (propName !== 'boolean' && activeState.value.activeModifiers[propName]) {
    activeState.value.activeModifiers[propName] = [...(variant.modifiers || [])]
  }
  toast.success(`${variant.label} 옵션이 상단 샌드박스에 적용되었습니다.`)
}

const formatModelValueDisplay = (val) => {
  if (val instanceof File) return `File("${val.name}")`
  if (val instanceof FileList) {
    return `FileList(${Array.from(val).map(f => f.name).join(', ')})`
  }
  if (val instanceof Date) return val.toISOString()
  return JSON.stringify(val)
}

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    toast.success('코드가 클립보드에 복사되었습니다!')
  } catch {
    toast.warning('클립보드 복사에 실패했습니다.')
  }
}

onMounted(() => {
  const polyfill = document.createElement('script')
  polyfill.setAttribute('src', 'https://polyfill.appie.dev/polyfill.min.js')
  document.head.appendChild(polyfill)
})
</script>

<style lang="postcss">
@import "https://use.typekit.net/lzi5ris.css"; /* proxima-soft */
@import "https://cdn.jsdelivr.net/gh/moonspam/NanumSquare@1.0/nanumsquare.css"; /* NanumSquare */
@import "https://fontawesome.appie.dev/css/all.min.css"; /* fontawesome */

* {
  font-family: "proxima-soft", "NanumSquare", sans-serif;
}
</style>
