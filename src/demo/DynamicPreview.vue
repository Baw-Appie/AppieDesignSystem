<template>
  <div class="w-full">
    <!-- 1. Service Mode (e.g. ApToast, ApDialog) -->
    <div v-if="entry.category === 'service' && entry.companionService" class="space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <ap-button
          v-for="method in entry.companionService.methods"
          :key="method.name"
          :type="getMethodButtonType(method.name)"
          @click="invokeServiceMethod(method.name)"
        >
          {{ entry.companionService.composableName }}().{{ method.name }}() 실행
        </ap-button>
        <ap-button
          v-if="entry.id === 'ap-dialog'"
          type="info light"
          @click="invokeDialogStringAlert"
        >
          dialog.alert('문자열 호출') 테스트
        </ap-button>
      </div>

      <!-- Inline Live Component Preview using the actual Toast component -->
      <div
        v-if="entry.id === 'ap-toast'"
        class="relative py-6 px-4 w-full rounded-xl bg-slate-900/90 border border-slate-700/80 flex flex-col items-center justify-center gap-3 overflow-hidden"
      >
        <div class="text-xs text-slate-400">
          실시간 컴포넌트 인라인 프리뷰 (상단 버튼 클릭 시 실제 Body 토스트 호출)
        </div>
        <component
          :is="entry.component"
          ref="compRef"
          class="visible !static !translate-x-0 !translate-y-0 !h-auto flex justify-center"
          v-bind="resolvedProps"
          :handler="() => emitLog('action-click', { action: resolvedProps.action })"
        />
      </div>

      <!-- Promise Result Inspector for DialogService -->
      <div
        v-if="lastServiceResult !== undefined"
        class="rounded-xl bg-slate-900 text-slate-100 p-4 border border-slate-700 text-xs font-mono"
      >
        <div class="text-sky-400 font-semibold mb-1">
          마지막 서비스 Promise 반환 결과 (Resolved Value):
        </div>
        <pre class="overflow-x-auto">{{ JSON.stringify(lastServiceResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- 2. Directive Mode (e.g. ApContextMenu / v-ap-context-menu) -->
    <div v-else-if="entry.category === 'directive'" class="space-y-4">
      <div
        :key="contextMenuKey"
        v-ap-context-menu="executableMenus"
        class="rounded-2xl border-2 border-dashed border-sky-500/60 bg-sky-500/5 hover:bg-sky-500/10 transition p-8 text-center cursor-context-menu select-none flex flex-col items-center justify-center gap-3"
      >
        <img
          :src="sampleAvatar"
          alt="Context menu target"
          class="w-14 h-14 rounded-2xl object-cover shadow-md border border-sky-400/40"
        />
        <div class="font-bold text-base">
          이 영역에서 마우스 우클릭(Right-Click) 해보세요!
        </div>
        <p class="text-xs text-gray-500 dark:text-gray-400">
          현재 설정된 메뉴 항목 {{ executableMenus.length }}개가 우클릭 좌표에 동적으로 렌더링됩니다.
        </p>
      </div>
    </div>

    <!-- 3. Contained / Fullscreen Modal Component (ApModal) -->
    <div v-else-if="entry.id === 'ap-modal'" class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <ap-button
            :type="modalOpen ? 'dismiss' : 'default'"
            @click="modalOpen = !modalOpen"
          >
            {{ modalOpen ? '인라인 모달 닫기' : '인라인 모달 다시 열기' }}
          </ap-button>
          <ap-button
            type="info light"
            @click="fullscreenModalOpen = true"
          >
            전체화면(Fullscreen) 모달로 테스트
          </ap-button>
        </div>
        <span class="text-xs text-gray-500 dark:text-gray-400">
          autoClose 활성화 시 하단 버튼 클릭으로 close 이벤트가 발생합니다.
        </span>
      </div>

      <!-- Contained transform stage scopes position:fixed inside the preview box -->
      <div
        v-if="modalOpen"
        class="relative w-full h-80 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-inner"
        style="transform: translateZ(0)"
      >
        <component
          :is="entry.component"
          :key="modalRenderKey"
          ref="compRef"
          v-bind="resolvedProps"
          @close="handleModalClose('inline')"
        >
          <template v-if="slotEnabled.icon" #icon>
            <i :class="slotValues.icon || 'fas fa-bolt'" />
          </template>
          <template v-if="slotEnabled.header" #header>
            <h3 class="text-xl font-bold">{{ slotValues.header }}</h3>
          </template>
          <template v-if="slotEnabled.body" #body>
            <div class="flex items-center gap-3">
              <img
                :src="sampleAvatar"
                alt="Avatar"
                class="w-11 h-11 rounded-xl object-cover shrink-0"
              />
              <p>{{ slotValues.body }}</p>
            </div>
          </template>
          <template v-if="slotEnabled.footer" #footer>
            <div class="flex justify-end gap-2">
              <ap-button type="dismiss" @click="handleModalClose('custom-footer')">
                {{ slotValues.footer || '커스텀 닫기' }}
              </ap-button>
            </div>
          </template>
        </component>
      </div>
      <div
        v-else
        class="h-40 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center gap-2 text-sm text-gray-500"
      >
        <span>모달이 닫혔습니다 (@close 이벤트 발생)</span>
        <ap-button type="default light" @click="modalOpen = true">
          모달 다시 열기
        </ap-button>
      </div>

      <!-- Fullscreen Modal -->
      <component
        :is="entry.component"
        v-if="fullscreenModalOpen"
        v-bind="resolvedProps"
        @close="fullscreenModalOpen = false; emitLog('close', { mode: 'fullscreen' })"
      >
        <template v-if="slotEnabled.icon" #icon>
          <i :class="slotValues.icon || 'fas fa-bolt'" />
        </template>
        <template v-if="slotEnabled.header" #header>
          <h3 class="text-xl font-bold">{{ slotValues.header }}</h3>
        </template>
        <template v-if="slotEnabled.body" #body>
          <p>{{ slotValues.body }}</p>
        </template>
      </component>
    </div>

    <!-- 4. Parent Container with Provide/Inject Children (ApTabs) -->
    <div v-else-if="entry.providesKey && entry.childComponent" class="space-y-4">
      <component
        :is="entry.component"
        ref="compRef"
        v-bind="resolvedProps"
        v-on="dynamicEventListeners"
      >
        <component
          :is="entry.childComponent.component"
          v-for="(tab, idx) in tabItems"
          :key="tab.value + '-' + idx"
          :label="tab.label"
          :value="tab.value"
          :hidden="tab.hidden"
        >
          <div class="p-4 mt-2 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 flex items-center gap-4">
            <img
              :src="sampleAvatar"
              alt="Tab illustration"
              class="w-12 h-12 rounded-xl object-cover shrink-0"
            />
            <div>
              <div class="font-bold text-sm">
                선택된 탭: {{ tab.label }} (value: <code>{{ tab.value }}</code>)
              </div>
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {{ tab.content }}
              </p>
            </div>
          </div>
        </component>
      </component>

      <!-- Dynamic Tab Items Manager when in interactive playground -->
      <div
        v-if="interactive"
        class="pt-3 border-t border-gray-200 dark:border-zinc-800 flex flex-wrap items-center gap-2 text-xs"
      >
        <span class="font-semibold text-gray-500">하위 {{ entry.childComponent.displayName }} 동적 제어:</span>
        <button
          v-for="(tab, idx) in tabItems"
          :key="idx"
          type="button"
          class="px-2.5 py-1 rounded-lg border transition"
          :class="
            tab.hidden
              ? 'border-red-300 bg-red-50 text-red-600 dark:bg-red-950/40 dark:border-red-800 dark:text-red-300'
              : 'border-gray-300 bg-white text-gray-700 dark:bg-zinc-800 dark:border-zinc-700 dark:text-gray-200'
          "
          @click="tab.hidden = !tab.hidden"
        >
          {{ tab.label }} ({{ tab.hidden ? '숨김' : '표시중' }})
        </button>
        <button
          type="button"
          class="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/30 font-medium hover:bg-sky-500/20 transition"
          @click="addTabItem"
        >
          + 탭 아이템 추가
        </button>
      </div>
    </div>

    <!-- 5. Child Component Requiring Parent Wrapper (ApTabsItem) -->
    <div v-else-if="entry.injectsKey && entry.parentComponent" class="space-y-2">
      <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">
        * <code>{{ entry.displayName }}</code>은(는) <code>{{ entry.parentComponent.displayName }}</code> 컨텍스트 내부에서 동작하므로 부모 컨테이너와 함께 렌더링됩니다.
      </div>
      <component :is="entry.parentComponent.component" @label-selected="e => emitLog('label-selected', e)">
        <component
          :is="entry.component"
          ref="compRef"
          :label="resolvedProps.label || 'Custom Tab'"
          :value="resolvedProps.value || 'custom'"
          :hidden="resolvedProps.hidden"
          :active="resolvedProps.active"
        >
          <div class="p-4 mt-2 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
            {{ slotValues.default || '현재 테스트 중인 ApTabsItem 슬롯 콘텐츠입니다.' }}
          </div>
        </component>
        <component
          :is="entry.component"
          label="비교용 두번째 탭 (Sibling)"
          value="sibling"
        >
          <div class="p-4 mt-2 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
            두 번째 비교 탭 콘텐츠입니다.
          </div>
        </component>
      </component>
    </div>

    <!-- 6. Scoped Table Component (ApTable) -->
    <div v-else-if="entry.id === 'ap-table'" class="w-full">
      <component
        :is="entry.component"
        ref="compRef"
        v-bind="resolvedProps"
        v-on="dynamicEventListeners"
      >
        <template #header>
          <tr>
            <th v-for="col in dynamicTableColumns" :key="col">
              {{ col.toUpperCase() }}
            </th>
            <th>ACTION</th>
          </tr>
        </template>
        <template #body="scope">
          <tr v-for="(row, rIdx) in scope.data" :key="rIdx">
            <td
              v-for="(col, cIdx) in dynamicTableColumns"
              :key="col"
              :class="{ primary: cIdx === 0 }"
            >
              <div v-if="cIdx === 0" class="flex items-center gap-2.5">
                <img
                  :src="sampleAvatar"
                  alt="User"
                  class="w-6 h-6 rounded-full object-cover"
                />
                <span>{{ row[col] }}</span>
              </div>
              <span v-else>{{ row[col] }}</span>
            </td>
            <td>
              <ap-button
                type="danger small"
                @click="emitLog('row-action', { row })"
              >
                선택
              </ap-button>
            </td>
          </tr>
        </template>
      </component>
    </div>

    <!-- 7. Popover Component (ApPopover) -->
    <div v-else-if="entry.id === 'ap-popover'" class="py-8 flex justify-center">
      <component
        :is="entry.component"
        ref="compRef"
        :text="resolvedProps.text || 'Popover Message'"
      >
        <ap-button type="default">
          {{ slotValues.default || '여기에 마우스를 올려보세요' }}
        </ap-button>
      </component>
    </div>

    <!-- 8. Radio Input Special Case (renders pair of radios so selection is testable) -->
    <div
      v-else-if="entry.id === 'ap-input' && resolvedProps.inputType === 'radio'"
      class="flex items-center gap-6"
    >
      <label class="inline-flex items-center gap-2 cursor-pointer text-sm">
        <component
          :is="entry.component"
          ref="compRef"
          v-bind="resolvedProps"
          name="demoRadioGroup"
          :radioValue="resolvedProps.radioValue || 'option_a'"
          v-on="dynamicEventListeners"
        />
        <span>라디오 1 ({{ resolvedProps.radioValue || 'option_a' }})</span>
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer text-sm">
        <component
          :is="entry.component"
          v-bind="resolvedProps"
          name="demoRadioGroup"
          radioValue="option_b"
          v-on="dynamicEventListeners"
        />
        <span>라디오 2 (option_b)</span>
      </label>
    </div>

    <!-- 9. Generic Dynamic Component Rendering -->
    <div v-else class="w-full">
      <component
        :is="entry.component"
        ref="compRef"
        v-bind="resolvedProps"
        v-on="dynamicEventListeners"
      >
        <template v-if="slotEnabled.checkboxLabel" #checkboxLabel>
          <span class="font-medium text-sky-600 dark:text-sky-400">
            {{ slotValues.checkboxLabel }}
          </span>
        </template>
        <template v-if="slotEnabled.default" #default>
          {{ slotValues.default }}
        </template>
      </component>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useDialog, useToast } from '../main.module.js'

const props = defineProps({
  entry: {
    type: Object,
    required: true,
  },
  resolvedProps: {
    type: Object,
    default: () => ({}),
  },
  slotValues: {
    type: Object,
    default: () => ({}),
  },
  slotEnabled: {
    type: Object,
    default: () => ({}),
  },
  toastDuration: {
    type: Number,
    default: undefined,
  },
  sampleAvatar: {
    type: String,
    default: '',
  },
  interactive: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['update-prop', 'event-logged'])

const dialog = useDialog()
const toast = useToast()
const compRef = ref(null)
const modalOpen = ref(true)
const fullscreenModalOpen = ref(false)
const lastServiceResult = ref(undefined)

const modalRenderKey = computed(
  () => `${props.resolvedProps.autoClose}-${props.slotEnabled.footer}`
)

const tabItems = ref([
  {
    label: 'Overview',
    value: 'overview',
    hidden: false,
    content: '컴포넌트의 주요 상태와 프리뷰를 확인하는 기본 탭입니다.',
  },
  {
    label: 'Tokens & Theme',
    value: 'tokens',
    hidden: false,
    content: 'Primary 색상 토큰과 다크모드 스타일이 자동 적용됩니다.',
  },
  {
    label: 'Accessibility',
    value: 'a11y',
    hidden: false,
    content: '키보드 내비게이션 및 포커스 제어를 지원합니다.',
  },
])

const addTabItem = () => {
  const index = tabItems.value.length + 1
  tabItems.value.push({
    label: `Tab ${index}`,
    value: `tab_${index}`,
    hidden: false,
    content: `동적으로 추가된 ${index}번째 탭 콘텐츠입니다.`,
  })
}

const dynamicTableColumns = computed(() => {
  const list = props.resolvedProps.listArray
  if (Array.isArray(list) && list.length > 0 && typeof list[0] === 'object' && list[0] !== null) {
    return Object.keys(list[0])
  }
  return ['id', 'name', 'role']
})

const executableMenus = computed(() => {
  const rawMenus = Array.isArray(props.resolvedProps.menus) ? props.resolvedProps.menus : []
  return rawMenus.map((item, idx) => ({
    icon: item.icon,
    label: item.label || `Menu ${idx + 1}`,
    handler: () => {
      emitLog('context-menu-select', { index: idx, label: item.label })
      toast.show({
        type: 'info',
        text: `컨텍스트 메뉴 실행: ${item.label}`,
      })
    },
  }))
})

const contextMenuKey = computed(() => JSON.stringify(props.resolvedProps.menus || []))

const emitLog = (eventName, payload) => {
  emit('event-logged', {
    component: props.entry.displayName,
    event: eventName,
    payload,
    timestamp: new Date().toLocaleTimeString(),
  })
}

const handleModalClose = (source) => {
  modalOpen.value = false
  emitLog('close', { source })
}

// Dynamically wire all discovered emits + click event
const dynamicEventListeners = computed(() => {
  const listeners = {}

  for (const eventName of props.entry.emits) {
    listeners[eventName] = (payload) => {
      if (eventName.startsWith('update:')) {
        const propName = eventName.slice('update:'.length)
        const normalizedPayload =
          payload instanceof File
            ? payload
            : payload instanceof FileList
              ? payload
              : payload
        emit('update-prop', { prop: propName, value: normalizedPayload })
      }
      emitLog(
        eventName,
        payload instanceof Event
          ? { type: payload.type, value: payload.target?.value }
          : payload instanceof File
            ? { fileName: payload.name, size: payload.size }
            : payload
      )
    }
  }

  if (props.entry.id === 'ap-button' || props.entry.id === 'ap-big-button') {
    listeners.click = () => {
      emitLog('click', { type: props.resolvedProps.type || 'default' })
    }
  }

  return listeners
})

const getMethodButtonType = (name) => {
  if (['success', 'warning', 'danger'].includes(name)) return name
  if (name === 'closeAll') return 'dismiss'
  return 'default'
}

const invokeServiceMethod = async (methodName) => {
  if (props.entry.id === 'ap-toast') {
    if (methodName === 'closeAll') {
      toast.closeAll()
      emitLog('toast.closeAll()', {})
      return
    }
    const options = {
      text: props.resolvedProps.text || 'Appie Design System Toast!',
      action: props.resolvedProps.action || undefined,
      type: props.resolvedProps.type || undefined,
      duration: props.toastDuration,
      handler: () => {
        emitLog('toast.actionHandler()', { action: props.resolvedProps.action })
      },
    }
    toast[methodName](options)
    emitLog(`toast.${methodName}()`, options)
  } else if (props.entry.id === 'ap-dialog') {
    const options = {
      ...props.resolvedProps,
    }
    emitLog(`dialog.${methodName}() 호출`, options)
    const result = await dialog[methodName](options)
    lastServiceResult.value = result
    emitLog(`dialog.${methodName}() 완료`, result)
  }
}

const invokeDialogStringAlert = async () => {
  const msg = props.resolvedProps.message || '문자열로 호출하면 canCancel 설정과 무관하게 취소 버튼이 숨겨집니다.'
  emitLog("dialog.alert('string')", msg)
  const res = await dialog.alert(msg)
  lastServiceResult.value = res
}

const callExposedMethod = (methodName) => {
  const instance = compRef.value
  if (!instance || typeof instance[methodName] !== 'function') {
    toast.warning(`현재 상태에서 ${methodName}() 메서드를 직접 호출할 수 없습니다.`)
    return
  }
  try {
    const result = instance[methodName]()
    emitLog(`${methodName}()`, { returned: result })
  } catch (err) {
    emitLog(`${methodName}() [안내]`, { note: '인자가 필요한 내부 핸들러입니다.' })
  }
}

watch(
  () => props.entry.id,
  () => {
    modalOpen.value = true
    fullscreenModalOpen.value = false
    lastServiceResult.value = undefined
  }
)

defineExpose({
  callExposedMethod,
})
</script>
