# Appie Design System

Vue 3용 디자인 시스템입니다. 프로젝트별 기본값은 플러그인을 설치할 때 지정합니다.

```js
import { createApp } from 'vue'
import ADS from '@baw-appie/designsystem'
import App from './App.vue'

const app = createApp(App)

app.use(ADS, {
  theme: {
    primary: 'violet',
  },
  defaults: {
    dialog: {
      confirmText: '확인',
      dismissText: '취소',
      confirmButtonType: 'default',
      canCancel: true,
      canConfirm: true,
    },
    select: {
      placeholder: '선택하세요',
      searchPlaceholder: '검색어 입력',
      noSearchResultText: '검색 결과가 없습니다',
    },
    input: {
      selectText: '파일 선택',
      dragText: '파일을 끌어놓거나 클릭해 선택하세요',
    },
    table: {
      prevText: '이전',
      nextText: '다음',
    },
    datePicker: {
      placeholder: '날짜 선택',
      todayText: '오늘',
      clearText: '지우기',
      selectTimeText: '시간 선택',
    },
    modal: {
      dismissText: '닫기',
    },
    toast: {
      duration: 4500,
    },
  },
})

app.mount('#app')
```

설정은 필요한 항목만 지정할 수 있습니다. `app.use(ADS)`만 사용하면 기존 색상과 기본값을 유지합니다. 설정은 설치 시 앱별로 복사되며, 실행 중 설정 변경 API는 제공하지 않습니다.

## Primary 색상

`theme.primary`에는 다음 Tailwind 팔레트 이름을 지정합니다.

`red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`

HEX 색상은 받지 않습니다. 지원하지 않는 이름은 콘솔 경고를 출력하고 기존 색상을 사용합니다.

팔레트를 지정하면 기본 Button·BigButton·Alert, Modal의 기본 아이콘, Input의 기본 focus·체크 표시·파일 드롭 강조, Select의 선택 강조, DatePicker의 선택일·하단 버튼에 적용됩니다. `type="primary"`는 `type="default"`와 같은 의미이며, Modal에서는 `iconColor="primary"`를 사용할 수 있습니다.

기존 스타일의 색상 단계와 표현을 유지합니다. 일반 버튼은 `500 → 700`, light 버튼은 배경 `200 → 300`·텍스트 `600 → 800`, 큰 버튼은 `500 → 400` 그라데이션을 사용합니다. 투명도·텍스트 색상·다크 모드·로딩·disabled 처리는 기존대로 유지하며, `success`, `info`, `warning`, `danger`, `dismiss` 색상은 변경하지 않습니다.

Primary를 생략하면 기존 blue·sky 색상과 DatePicker의 기존 HEX 색상을 각각 유지합니다. 명시적으로 `primary: 'blue'`를 설정하면 기본 스타일 전체에 blue 팔레트를 적용하므로, 미설정 상태의 sky 표현과는 색상이 다릅니다.

색상 변수는 각 컴포넌트 루트에 적용합니다. 한 페이지에 여러 Vue 앱을 설치해도 설정이 공유되지 않으며, Body에 생성하는 dialog·toast에도 호출한 앱의 설정이 적용됩니다.

## 설정 항목과 기존 기본값

| 그룹 | 항목 | 기본값 |
| --- | --- | --- |
| `dialog` | `confirmText` | `'Confirm'` |
| `dialog` | `dismissText` | `'Dismiss'` |
| `dialog` | `confirmButtonType` | `'default'` |
| `dialog` | `canCancel` | `true` |
| `dialog` | `canConfirm` | `true` |
| `select` | `placeholder` | `'Select an option'` |
| `select` | `searchPlaceholder` | `'Typing to search'` |
| `select` | `noSearchResultText` | `'No results found'` |
| `input` | `selectText` | `'Select File'` |
| `input` | `dragText` | `'Drop your file here or click to select'` |
| `table` | `prevText` | `'Prev'` |
| `table` | `nextText` | `'Next'` |
| `datePicker` | `placeholder` | `'Select date'` |
| `datePicker` | `todayText` | `'Today'` |
| `datePicker` | `clearText` | `'Clear'` |
| `datePicker` | `selectTimeText` | `'Select Time'` |
| `modal` | `dismissText` | `'Dismiss'` |
| `toast` | `duration` | `4500` ms |

우선순위는 **개별 props·서비스 호출 옵션 → 프로젝트 설정 → 기존 기본값**입니다. `undefined`는 기본값을 사용하며 빈 문자열·`false`·`0`은 그대로 적용합니다. Toast의 `duration: 0`은 자동 종료를 비활성화합니다.

Dialog 내부 Select의 placeholder는 기존처럼 빈 값이며, `defaults.select.placeholder`를 설정하면 해당 문구를 사용합니다. 개별 form의 `placeholder`가 가장 우선합니다.

DatePicker의 새 문구 항목과 Modal의 `dismissText`는 같은 이름의 props로도 지정할 수 있습니다. DatePicker의 월·요일·AM/PM 표시, 날짜 포맷과 시간 선택 동작은 기존대로 유지합니다.

### 개별 컴포넌트 재정의

```vue
<template>
  <ap-dialog confirmText="삭제" confirmButtonType="danger" :canCancel="true" />
  <ap-select :options="options" placeholder="항목을 선택하세요" />
  <ap-input inputType="file" selectText="첨부 파일 선택" />
  <ap-date-picker todayText="오늘 날짜" clearText="초기화" selectTimeText="시간 지정" />
  <ap-modal dismissText="돌아가기" />
</template>
```

### Dialog·Toast 서비스

Options API의 `$dialog`·`$toast`와 Composition API의 `useDialog()`·`useToast()`는 동일한 프로젝트 기본값을 사용합니다. `useDialog()`와 `useToast()`는 컴포넌트의 `setup()`에서 호출합니다.

```js
import { useDialog, useToast } from '@baw-appie/designsystem'

const dialog = useDialog()
const toast = useToast()

await dialog.alert({
  title: '삭제 확인',
  message: '이 항목을 삭제하시겠습니까?',
  confirmText: '삭제',
  confirmButtonType: 'danger',
  canCancel: true,
})

await toast.show({
  text: '저장되었습니다',
  duration: 2000,
})

await toast.show({
  text: '작업 중입니다',
  duration: 0,
})
```

`dialog.form()`과 `dialog.alert()`는 확인 시 입력 데이터, 취소 시 `null`로 완료되는 Promise를 반환합니다. `dialog.alert('메시지')`처럼 문자열로 호출하면 프로젝트의 `canCancel` 설정과 관계없이 취소 버튼을 숨기는 기존 동작을 유지합니다. 서비스 호출은 전달받은 옵션 객체를 수정하지 않습니다.

## 개발과 검증

```sh
pnpm install
pnpm serve
pnpm build
```
