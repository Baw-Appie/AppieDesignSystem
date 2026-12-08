// Dynamic state synthesizer, variant matrix builder, and live code generator
// Works from the metadata produced by `discoverDesignSystem()` without hardcoding per-component views.

export function synthesizeInitialState(entry, activeDefaults = {}) {
  const propValues = {}
  const activeModifiers = {}
  const jsonTextMap = {}

  for (const prop of entry.props) {
    if (prop.supportsModifiers) {
      activeModifiers[prop.name] = []
    }

    // If bound to global ADS_CONFIG defaults, leave undefined initially so global config applies live,
    // or show placeholder from activeDefaults
    if (prop.configBinding) {
      propValues[prop.name] = undefined
      continue
    }

    if (prop.name === 'modelValue') {
      if (entry.id === 'ap-date-picker') {
        propValues[prop.name] = new Date(2026, 9, 23, 14, 30)
      } else if (entry.id === 'ap-select') {
        propValues[prop.name] = 'pro'
      } else if (entry.id === 'ap-input') {
        propValues[prop.name] = 'Appie Design System'
      } else {
        propValues[prop.name] = ''
      }
      continue
    }

    if (prop.controlKind === 'json') {
      const sample = synthesizeSampleStructuredValue(entry, prop)
      propValues[prop.name] = sample
      if (sample !== undefined) {
        jsonTextMap[prop.name] = JSON.stringify(sample, null, 2)
      }
      continue
    }

    if (prop.required && (prop.defaultValue === undefined || prop.defaultValue === '')) {
      if (prop.types.includes('String')) {
        propValues[prop.name] = `${entry.displayName} sample ${prop.name}`
      } else if (prop.types.includes('Number')) {
        propValues[prop.name] = 1
      } else {
        propValues[prop.name] = prop.defaultValue
      }
      continue
    }

    // Sensible initial values for optional props that are primary to a component's visual demo
    if (entry.id === 'ap-toast' && prop.name === 'text') {
      propValues[prop.name] = '변경 사항이 성공적으로 저장되었습니다.'
    } else if (entry.id === 'ap-toast' && prop.name === 'type') {
      propValues[prop.name] = 'success'
    } else if (entry.id === 'ap-toast' && prop.name === 'action') {
      propValues[prop.name] = '실행 취소'
    } else if (entry.id === 'ap-dialog' && prop.name === 'title') {
      propValues[prop.name] = '프로젝트 설정 업데이트'
    } else if (entry.id === 'ap-dialog' && prop.name === 'message') {
      propValues[prop.name] = '아래 양식을 입력하고 확인 버튼을 눌러 결과를 테스트하세요.'
    } else if (entry.id === 'ap-input' && prop.name === 'placeholder') {
      propValues[prop.name] = '텍스트를 입력하세요...'
    } else if (entry.id === 'ap-input' && prop.name === 'radioValue') {
      propValues[prop.name] = 'option_a'
    } else if (entry.id === 'ap-tabs-item' && prop.name === 'label') {
      propValues[prop.name] = 'Overview'
    } else if (entry.id === 'ap-tabs-item' && prop.name === 'value') {
      propValues[prop.name] = 'overview'
    } else {
      propValues[prop.name] = prop.defaultValue
    }
  }

  // Synthesize slot contents dynamically from discovered slots
  const slotValues = {}
  const slotEnabled = {}
  for (const slot of entry.slots) {
    slotEnabled[slot.name] = true
    if (slot.name === 'default') {
      slotValues.default =
        entry.id === 'ap-alert'
          ? '시스템 점검 안내: 모든 컴포넌트 옵션이 실시간으로 반영됩니다.'
          : entry.id === 'ap-popover'
            ? '여기에 마우스를 올려보세요 (Hover Me)'
            : `${entry.displayName} Action`
    } else if (slot.name === 'header') {
      slotValues.header = `${entry.displayName} Header Title`
    } else if (slot.name === 'body') {
      slotValues.body =
        '이 영역은 동적으로 추출된 #body 슬롯 콘텐츠입니다. 우측 옵션 패널에서 자유롭게 수정할 수 있습니다.'
    } else if (slot.name === 'footer') {
      slotValues.footer = ''
      slotEnabled.footer = false // Use component's default footer unless user enables custom footer
    } else if (slot.name === 'icon') {
      slotValues.icon = 'fas fa-bolt'
      slotEnabled.icon = true
    } else if (slot.name === 'checkboxLabel') {
      slotValues.checkboxLabel = '커스텀 체크박스 라벨 슬롯 (#checkboxLabel)'
      slotEnabled.checkboxLabel = false
    } else {
      slotValues[slot.name] = `${slot.name} slot content`
    }
  }

  return {
    propValues,
    activeModifiers,
    jsonTextMap,
    slotValues,
    slotEnabled,
  }
}

function synthesizeSampleStructuredValue(entry, prop) {
  if (entry.id === 'ap-select' && prop.name === 'items') {
    return [
      { value: 'starter', label: 'Starter Workspace (무료)' },
      { value: 'pro', label: 'Pro Design System (추천)' },
      { value: 'enterprise', label: 'Enterprise Cloud (무제한)' },
      { value: 'custom', label: 'Custom Dedicated Cluster' },
    ]
  }

  if (prop.name === 'listArray') {
    return [
      { id: 'ADS-101', name: '김애피 (Appie)', role: 'Design Lead', status: 'Active' },
      { id: 'ADS-102', name: '박성민 (Min)', role: 'Frontend Eng', status: 'Active' },
      { id: 'ADS-103', name: '이서연 (Seoyeon)', role: 'Product Designer', status: 'Review' },
      { id: 'ADS-104', name: '최지훈 (Jihun)', role: 'Core Maintainer', status: 'Active' },
      { id: 'ADS-105', name: '정하늘 (Haneul)', role: 'QA Engineer', status: 'Pending' },
      { id: 'ADS-106', name: '강도윤 (Doyun)', role: 'DX Specialist', status: 'Active' },
    ]
  }

  // Use discovered `itemSchema` fields for Array props (like `forms` in ApDialog or `menus` in ApContextMenu)
  if (prop.itemSchema.includes('inputType') && prop.itemSchema.includes('id')) {
    return [
      {
        id: 'projectName',
        label: '프로젝트 이름',
        placeholder: '예: Appie Next',
        type: 'default',
        inputType: 'text',
        value: 'Appie Design System',
      },
      {
        id: 'plan',
        label: '요금제 선택',
        inputType: 'select',
        value: 'pro',
        options: { starter: 'Starter', pro: 'Pro', enterprise: 'Enterprise' },
      },
      {
        id: 'notes',
        label: '배포 메모',
        placeholder: '전달할 메모를 입력하세요',
        inputType: 'textarea',
        value: '',
      },
      {
        id: 'agreeTerms',
        label: '배포 정책 및 가이드라인에 동의합니다',
        inputType: 'checkbox',
        type: 'success',
        value: true,
      },
    ]
  }

  if (prop.itemSchema.includes('label') && prop.itemSchema.includes('handler')) {
    return [
      { icon: 'fas fa-copy', label: '컴포넌트 코드 복사' },
      { icon: 'fas fa-magic', label: '기본 옵션으로 초기화' },
      { icon: 'fas fa-palette', label: '테마 팔레트 전환' },
      { icon: 'fas fa-trash', label: '캐시 비우기' },
    ]
  }

  return undefined
}

export function composeResolvedProps(entry, propValues, activeModifiers) {
  const resolved = {}
  for (const prop of entry.props) {
    if (['el', 'formDataBus', 'onCancel', 'onConfirm', 'handler'].includes(prop.name)) {
      continue
    }
    let val = propValues[prop.name]
    if (val === undefined || val === '') {
      if (prop.configBinding || val === undefined) continue
    }
    if (prop.supportsModifiers && typeof val === 'string') {
      const mods = activeModifiers[prop.name] || []
      if (mods.length > 0) {
        const base = val.split(' ')[0]
        val = [base, ...mods.filter(m => m !== base)].join(' ')
      }
    }
    resolved[prop.name] = val
  }
  return resolved
}

export function generateVariantGroups(entry) {
  const groups = []

  for (const prop of entry.props) {
    if (prop.enumOptions.length > 0) {
      const baseOptions = prop.supportsModifiers
        ? prop.enumOptions.filter(o => !prop.modifiers.includes(o))
        : prop.enumOptions

      groups.push({
        id: `enum-${prop.name}`,
        title: `${prop.name} 옵션 프리뷰 (${baseOptions.length}종)`,
        description: `컴포넌트 코드에서 자동 추출된 '${prop.name}' 속성 값별 렌더링 결과입니다. 카드를 클릭하면 상단 플레이그라운드에 즉시 적용됩니다.`,
        propName: prop.name,
        items: baseOptions.map(opt => ({
          label: `${prop.name}="${opt}"`,
          badge: opt,
          patch: { [prop.name]: opt },
          modifiers: [],
        })),
      })

      if (prop.supportsModifiers && prop.modifiers.length > 0) {
        for (const mod of prop.modifiers) {
          groups.push({
            id: `mod-${prop.name}-${mod}`,
            title: `${prop.name} + '${mod}' 모디파이어 조합`,
            description: `스타일시트에서 감지된 '.${mod}' 클래스 모디파이어와 기본 '${prop.name}' 값의 조합입니다.`,
            propName: prop.name,
            items: baseOptions.map(opt => ({
              label: `${prop.name}="${opt} ${mod}"`,
              badge: `${opt} ${mod}`,
              patch: { [prop.name]: opt },
              modifiers: [mod],
            })),
          })
        }
      }
    }
  }

  // Boolean state combinations
  const booleanProps = entry.props.filter(
    p => p.controlKind === 'boolean' && !['autoClose'].includes(p.name)
  )
  if (booleanProps.length > 0) {
    groups.push({
      id: 'boolean-states',
      title: `상태 옵션 (Boolean Props: ${booleanProps.map(p => p.name).join(', ')})`,
      description: 'Boolean 타입 옵션을 활성화했을 때의 상태 변화입니다.',
      propName: 'boolean',
      items: booleanProps.map(bProp => ({
        label: `:${bProp.name}="true"`,
        badge: bProp.name,
        patch: { [bProp.name]: true },
        modifiers: [],
      })),
    })
  }

  return groups
}

export function generateCodeSnippet(entry, propValues, activeModifiers, slotValues, slotEnabled, lang = 'html') {
  const resolved = composeResolvedProps(entry, propValues, activeModifiers)

  if (entry.category === 'service' && entry.companionService) {
    const svc = entry.companionService
    const composable = svc.composableName || 'useService'
    const firstMethod = svc.methods[0]?.name || 'show'
    const payload = { ...resolved }
    delete payload.modelValue
    return `import { ${composable} } from '@baw-appie/designsystem'\n\nconst service = ${composable}()\n\nawait service.${firstMethod}(${JSON.stringify(payload, null, 2)})`
  }

  if (entry.category === 'directive' && entry.companionService) {
    const dir = entry.companionService.directiveName || 'ap-context-menu'
    const menus = propValues.menus || []
    return `<template>\n  <ap-button v-${dir}="menus">\n    우클릭 메뉴 테스트\n  </ap-button>\n</template>\n\n<script setup>\nconst menus = ${JSON.stringify(menus, null, 2)}\n</script>`
  }

  const tag = entry.kebabName
  const attrParts = []

  // Add v-model if component supports it
  for (const vm of entry.vModels) {
    attrParts.push(`${vm.directive}="${vm.prop === 'modelValue' ? 'value' : vm.prop}"`)
  }

  for (const [key, val] of Object.entries(resolved)) {
    if (entry.vModels.some(vm => vm.prop === key)) continue
    const propMeta = entry.props.find(p => p.name === key)
    if (propMeta && val === propMeta.defaultValue && !propMeta.required) continue

    if (typeof val === 'boolean') {
      attrParts.push(val ? key : `:${key}="false"`)
    } else if (typeof val === 'number') {
      attrParts.push(`:${key}="${val}"`)
    } else if (typeof val === 'object' && val !== null) {
      attrParts.push(`:${key}="${key}Data"`)
    } else if (typeof val === 'string') {
      attrParts.push(`${key}="${val}"`)
    }
  }

  const activeSlots = entry.slots.filter(s => slotEnabled[s.name])
  const attrString = attrParts.length ? (lang === 'pug' ? `(${attrParts.join(' ')})` : ` ${attrParts.join(' ')}`) : ''

  if (lang === 'pug') {
    if (entry.id === 'ap-tabs') {
      return `ap-tabs${attrString}\n  ap-tabs-item(label="Overview" value="overview")\n    p Overview content\n  ap-tabs-item(label="Settings" value="settings")\n    p Settings content`
    }
    if (activeSlots.length === 0) {
      return `${tag}${attrString}`
    }
    if (activeSlots.length === 1 && activeSlots[0].name === 'default') {
      return `${tag}${attrString} ${slotValues.default || ''}`
    }
    const slotLines = activeSlots.map(s => {
      if (s.name === 'default') return `  | ${slotValues.default || ''}`
      return `  template(#${s.name})\n    | ${slotValues[s.name] || ''}`
    })
    return `${tag}${attrString}\n${slotLines.join('\n')}`
  }

  // HTML format
  if (entry.id === 'ap-tabs') {
    return `<ap-tabs${attrString}>\n  <ap-tabs-item label="Overview" value="overview">\n    <p>Overview content</p>\n  </ap-tabs-item>\n  <ap-tabs-item label="Settings" value="settings">\n    <p>Settings content</p>\n  </ap-tabs-item>\n</ap-tabs>`
  }
  if (activeSlots.length === 0) {
    return `<${tag}${attrString} />`
  }
  if (activeSlots.length === 1 && activeSlots[0].name === 'default') {
    return `<${tag}${attrString}>${slotValues.default || ''}</${tag}>`
  }
  const htmlSlots = activeSlots.map(s => {
    if (s.name === 'default') return `  ${slotValues.default || ''}`
    return `  <template #${s.name}>\n    ${slotValues[s.name] || ''}\n  </template>`
  })
  return `<${tag}${attrString}>\n${htmlSlots.join('\n')}\n</${tag}>`
}
