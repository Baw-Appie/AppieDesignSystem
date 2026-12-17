# Appie Design System

[English](./README.md) | **한국어**

Appie 프로젝트에서 사용하는 Vue 3 컴포넌트 라이브러리입니다. 버튼, 입력 폼, 셀렉트 박스, 날짜 선택기, 테이블, 탭, 모달과 Dialog·Toast·Context Menu 서비스를 제공합니다. 플러그인을 한 번 설치하면 모두 등록되며, 프로젝트별 기본값(Primary 색상, 버튼 문구, placeholder 등)은 설치할 때 지정합니다.

- Vue 3 플러그인: `app.use(ADS)` 한 번으로 모든 컴포넌트·서비스·디렉티브를 전역 등록
- Tailwind 팔레트 이름으로 Primary 색상 지정
- 프로젝트 단위 기본 문구·동작 설정, 컴포넌트·호출 단위 재정의
- Promise 기반 Dialog·Toast 서비스 (Options API, Composition API 모두 지원)
- `prefers-color-scheme` 기반 다크 모드 자동 적용
- 스타일이 번들에 포함되어 있어 별도의 CSS import나 Tailwind CSS 설정이 필요 없음

## 목차

- [요구 사항](#요구-사항)
- [설치](#설치)
- [빠른 시작](#빠른-시작)
- [프로젝트 설정](#프로젝트-설정)
  - [Primary 색상](#primary-색상)
  - [설정 항목과 기존 기본값](#설정-항목과-기존-기본값)
- [컴포넌트](#컴포넌트)
- [서비스](#서비스)
- [디렉티브](#디렉티브)
- [아이콘과 다크 모드](#아이콘과-다크-모드)
- [개발](#개발)
- [라이선스](#라이선스)

## 요구 사항

- Vue `^3.4.0` (peer dependency)
- ES 모듈을 지원하는 번들러 (Vite, webpack 등). 패키지는 ES 모듈(`dist/designsystem3.es.mjs`)로만 배포됩니다.

## 설치

```sh
pnpm add @baw-appie/designsystem
# 또는
npm install @baw-appie/designsystem
```

## 빠른 시작

```js
import { createApp } from 'vue'
import ADS from '@baw-appie/designsystem'
import App from './App.vue'

const app = createApp(App)

app.use(ADS)
app.mount('#app')
```

설치하면 모든 컴포넌트가 전역으로 등록됩니다. 템플릿에서는 kebab-case(`<ap-button>`)와 PascalCase(`<ApButton>`)를 모두 사용할 수 있습니다.

```vue
<template>
  <ap-alert type="success">저장되었습니다.</ap-alert>
  <ap-input v-model="name" placeholder="이름" />
  <ap-button buttonType="button" @click="save">저장</ap-button>
</template>
```

## 프로젝트 설정

`app.use()`의 두 번째 인자로 설정을 전달합니다. 필요한 항목만 지정할 수 있습니다.

```js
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
```

`app.use(ADS)`만 사용하면 기존 색상과 기본값을 유지합니다. 설정은 설치 시 앱별로 복사되며, 실행 중 설정 변경 API는 제공하지 않습니다.

### Primary 색상

`theme.primary`에는 다음 Tailwind 팔레트 이름을 지정합니다.

`red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`

HEX 색상은 받지 않습니다. 지원하지 않는 이름은 콘솔 경고를 출력하고 기존 색상을 사용합니다.

팔레트는 다음 항목에 적용됩니다.

- 기본 `Button`·`BigButton`·`Alert`
- `Modal`의 기본 아이콘 색상
- `Input`의 기본 focus·체크 표시·파일 드롭 강조
- `Select`의 선택 강조
- `DatePicker`의 선택일·하단 버튼

`type="primary"`는 `type="default"`와 같은 의미이며, `Modal`에서는 `iconColor="primary"`를 사용할 수 있습니다.

기존 스타일의 색상 단계와 표현을 유지합니다. 일반 버튼은 `500 → 700`, light 버튼은 배경 `200 → 300`·텍스트 `600 → 800`, 큰 버튼은 `500 → 400` 그라데이션을 사용합니다. 투명도·텍스트 색상·다크 모드·로딩·disabled 처리는 기존대로 유지하며, `success`, `info`, `warning`, `danger`, `dismiss` 색상은 변경하지 않습니다.

Primary를 생략하면 기존 blue·sky 색상과 DatePicker의 기존 HEX 색상을 각각 유지합니다. 명시적으로 `primary: 'blue'`를 설정하면 기본 스타일 전체에 blue 팔레트를 적용하므로, 미설정 상태의 sky 표현과는 색상이 다릅니다.

색상 변수는 각 컴포넌트 루트에 적용합니다. 한 페이지에 여러 Vue 앱을 설치해도 설정이 공유되지 않으며, `<body>`에 생성하는 dialog·toast에도 호출한 앱의 설정이 적용됩니다.

### 설정 항목과 기존 기본값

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

DatePicker의 문구 항목과 Modal의 `dismissText`는 같은 이름의 props로도 지정할 수 있습니다. DatePicker의 월·요일·AM/PM 표시, 날짜 포맷과 시간 선택 동작은 기존대로 유지합니다.

```vue
<template>
  <ap-dialog confirmText="삭제" confirmButtonType="danger" :canCancel="true" />
  <ap-select :items="items" placeholder="항목을 선택하세요" />
  <ap-input inputType="file" selectText="첨부 파일 선택" />
  <ap-date-picker todayText="오늘 날짜" clearText="초기화" selectTimeText="시간 지정" />
  <ap-modal dismissText="돌아가기" />
</template>
```

## 컴포넌트

| 컴포넌트 | 설명 |
| --- | --- |
| `ApButton` | 색상·light·small·로딩 표현을 지원하는 일반 버튼 |
| `ApBigButton` | 그라데이션 큰 버튼 |
| `ApAlert` | 색상 메시지 박스 |
| `ApInput` | 텍스트·textarea·radio·checkbox·파일·파일 드롭 영역·커스텀 입력 |
| `ApSelect` | 검색·아이콘·키보드 탐색을 지원하는 셀렉트 박스 |
| `ApDatePicker` | 시간 선택을 지원하는 날짜 선택기 |
| `ApTable` | 클라이언트·서버 페이지네이션을 지원하는 테이블 |
| `ApTabs`, `ApTabsItem` | 탭 그룹과 탭 패널 |
| `ApModal` | 모달 창 |
| `ApPopover` | 마우스를 올리면 표시되는 팝오버 |
| `ApSkeleton` | 로딩 스켈레톤 |
| `ApDialog` | Dialog 서비스가 사용하는 대화 상자 (보통 `useDialog()`로 엽니다) |

여러 컴포넌트에서 공통으로 사용하는 색상 type은 `default`, `primary`, `success`, `info`, `warning`, `danger`, `dismiss`입니다.

### ApButton

```vue
<ap-button>기본</ap-button>
<ap-button type="danger">삭제</ap-button>
<ap-button type="success light">Light</ap-button>
<ap-button type="default small">작은 버튼</ap-button>
<ap-button buttonType="button" :isLoading="saving" @click="save">저장</ap-button>
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` | 색상 type. 공백 뒤에 `light`를 붙이면 light 스타일(`'danger light'`), `'small'` 또는 `small`을 붙이면 작은 버튼 |
| `buttonType` | `String` | `'submit'` | 네이티브 `type` 속성: `submit`, `button`, `reset` |
| `disabled` | `Boolean` | `false` | 비활성화 |
| `isLoading` | `Boolean` | `false` | 로딩 스피너 표시 및 비활성화 |

> `buttonType`의 기본값은 `submit`입니다. `<form>` 안에서 제출하지 않을 버튼에는 `buttonType="button"`을 지정하세요.

template ref로 `focus()` 메서드를 사용할 수 있습니다.

### ApBigButton

```vue
<ap-big-button type="success" buttonType="button">시작하기</ap-big-button>
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` | 색상 type |
| `buttonType` | `String` | `'submit'` | `submit`, `button`, `reset` |
| `disabled` | `Boolean` | `false` | 비활성화 |

### ApAlert

```vue
<ap-alert type="warning" icon="fas fa-exclamation-triangle">
  입력값을 확인해 주세요.
</ap-alert>
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` | 색상 type |
| `icon` | `String` | — | 아이콘 클래스 이름 (예: Font Awesome) |

### ApInput

```vue
<ap-input v-model="email" inputType="email" placeholder="이메일" icon="fas fa-envelope" />
<ap-input v-model="price" inputType="number" prefix="₩" suffix="원" />
<ap-input v-model="memo" inputType="textarea" />
<ap-input v-model="agree" inputType="checkbox" placeholder="약관에 동의합니다" />
<ap-input v-model="size" inputType="radio" name="size" radioValue="large" />
<ap-input v-model="file" inputType="file" accept="image/*" />
<ap-input v-model="files" inputType="filearea" multiple />
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `modelValue` | any | `''` | `v-model`로 바인딩 |
| `inputType` | `String` | `'text'` | 네이티브 input type 또는 `textarea`, `radio`, `checkbox`, `file`, `filearea`, `custom` |
| `type` | `String` | `'default'` | focus·체크 표시의 색상 type |
| `placeholder` | `String` | `''` | placeholder. `checkbox`에서는 라벨로 사용 |
| `name` | `String` | `''` | `name` 속성 |
| `icon` | `String` | — | 입력창 안에 표시할 아이콘 클래스 이름 |
| `prefix`, `suffix` | `String` | — | 입력창 앞·뒤에 표시할 텍스트 |
| `radioValue` | any | `''` | `radio`의 값 |
| `disabled` | `Boolean` | `false` | 비활성화 |
| `multiple` | `Boolean` | `false` | `file`·`filearea`에서 여러 파일 선택 |
| `accept` | `String` | — | `file`·`filearea`에서 허용할 파일 형식 |
| `autocomplete` | `String` | — | `autocomplete` 속성 |
| `tabindex` | any | — | `tabindex` 속성 |
| `selectText` | `String` | 프로젝트 기본값 | `file`의 버튼 문구 |
| `dragText` | `String` | 프로젝트 기본값 | `filearea`의 안내 문구 |

- `checkbox`는 `Boolean` 값을 바인딩합니다. 라벨은 `#checkboxLabel` 슬롯으로도 전달할 수 있습니다.
- `file`·`filearea`는 `File`(또는 `multiple`일 때 `FileList`)을 바인딩합니다. `filearea`에 드래그 앤 드롭할 때는 첫 번째 파일만 바인딩합니다.
- `custom`은 기본 슬롯을 입력창 모양의 박스 안에 렌더링합니다.
- 이벤트: `update:modelValue`, `input`, `focus`, `keypress`, `change`(파일 선택)
- template ref로 `focus()` 메서드를 사용할 수 있습니다.

### ApSelect

```vue
<ap-select
  v-model="country"
  :items="[
    { value: 'kr', label: '대한민국', icon: '/flags/kr.svg' },
    { value: 'us', label: '미국', icon: '/flags/us.svg' },
  ]"
  searchable
  @chosen="onChosen"
/>

<!-- 레거시 객체 형식: { value: label } -->
<ap-select v-model="fruit" :options="{ apple: '사과', banana: '바나나' }" />
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `modelValue` | `String`, `Number` | — | 선택된 값 |
| `items` | `Array` | — | `{ value, label, icon }` 목록. `options`보다 우선 |
| `options` | `Object` | — | 레거시 `{ [value]: label }` 목록. 값은 문자열이 됨 |
| `placeholder` | `String` | 프로젝트 기본값 | 선택 전 표시 문구 |
| `searchable` | `Boolean` | `false` | 라벨 검색 입력창 표시 |
| `searchPlaceholder` | `String` | 프로젝트 기본값 | 검색 입력창 placeholder |
| `noSearchResultText` | `String` | 프로젝트 기본값 | 검색 결과가 없을 때 문구 |
| `icon` | `String` | — | 레거시 `options` 전용: `icon + value + '.svg'` 경로의 이미지 표시 |
| `iconReverse` | `Boolean` | `false` | 아이콘 색상 반전 |

- 이벤트: `update:modelValue`, `chosen`(선택한 값)
- 키보드: `Enter`·`Space`·`↓`로 열기, `↑`·`↓`로 이동, `Enter`·`Space`로 선택, `Esc`로 닫기
- `reset()` 메서드로 선택을 초기화할 수 있습니다.

### ApDatePicker

```vue
<ap-date-picker v-model="date" />
<ap-date-picker v-model="meetingAt" format="MM/DD/YYYY" enableTimePicker use24HourTime :timeStep="30" />
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `modelValue` | `Date`, `String`, `Number` | `null` | 선택된 날짜. `Date`로 내보내며, 지우면 `null` |
| `format` | `String` | `'YYYY-MM-DD'` | 표시 형식: `YYYY-MM-DD`, `MM/DD/YYYY`, `DD/MM/YYYY` |
| `minDate`, `maxDate` | `Date`, `String` | `null` | 선택 가능 범위 |
| `enableTimePicker` | `Boolean` | `false` | 시간 선택 표시 |
| `use24HourTime` | `Boolean` | `false` | AM/PM 대신 24시간 표기 |
| `timeStep` | `Number` | `15` | 분 단위 간격 |
| `disabled` | `Boolean` | `false` | 비활성화 |
| `placeholder`, `todayText`, `clearText`, `selectTimeText` | `String` | 프로젝트 기본값 | 문구 |

이벤트: `update:modelValue`, `change`

### ApTable

`header` 슬롯은 `<thead>`, `body` 슬롯은 `<tbody>`에 렌더링됩니다. `body` 슬롯은 현재 페이지의 행을 `data`로 받습니다. 페이지가 2개 이상일 때만 페이지 버튼이 표시되며, 가운데 페이지 표시를 누르면 첫 페이지로 돌아갑니다.

```vue
<ap-table :listArray="users" :pageSize="20" v-model:page="page">
  <template #header>
    <tr>
      <th>이름</th>
      <th>이메일</th>
    </tr>
  </template>
  <template #body="{ data }">
    <tr v-for="user in data" :key="user.id">
      <td>{{ user.name }}</td>
      <td>{{ user.email }}</td>
    </tr>
  </template>
</ap-table>
```

서버 페이지네이션은 전체 개수를 `listLength`, 현재 페이지의 행을 `paginatedData`로 전달하고 `page`가 바뀔 때 데이터를 불러옵니다.

```vue
<ap-table :listLength="total" :paginatedData="rows" :pageSize="20" v-model:page="page">
  ...
</ap-table>
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `listArray` | `Array` | — | 클라이언트 페이지네이션용 전체 데이터 |
| `pageSize` | `Number` | `10` | 페이지당 행 수 |
| `page` | `Number` | `0` | 현재 페이지(0부터 시작). `v-model:page` 사용 |
| `listLength` | `Number` | — | 서버 페이지네이션용 전체 행 수 |
| `paginatedData` | `Array` | — | 서버 페이지네이션용 현재 페이지 데이터 |
| `condensed` | `Boolean` | `false` | 행 여백 축소 |
| `prevText`, `nextText` | `String` | 프로젝트 기본값 | 페이지 버튼 문구 |

### ApTabs / ApTabsItem

```vue
<ap-tabs @label-selected="onTabChange">
  <ap-tabs-item label="프로필" value="profile" active>프로필 내용</ap-tabs-item>
  <ap-tabs-item label="설정" value="settings">설정 내용</ap-tabs-item>
  <ap-tabs-item label="관리자" value="admin" :hidden="!isAdmin">관리자 내용</ap-tabs-item>
</ap-tabs>
```

`ApTabs`

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `disabled` | `Boolean` | `false` | 탭 전환 막기 |
| `prerender` | `Boolean` | `false` | 첫 렌더링 때 모든 탭의 내용을 렌더링 |

- 이벤트: `label-selected`(`{ label, value }`). 선택된 탭이 바뀔 때 발생합니다(최초 선택 시에는 발생하지 않음).
- `select({ label, value })` 메서드로 코드에서 탭을 전환할 수 있습니다.

`ApTabsItem`

| Prop | 타입 | 설명 |
| --- | --- | --- |
| `label` | `String`, `Number` | 탭 제목 |
| `value` | `String`, `Number` | 탭 식별 값 |
| `active` | `Boolean` | 처음 선택될 탭. 없으면 첫 번째 탭 선택 |
| `hidden` | `Boolean` | 탭 제목 숨김 |
| `icon` | `Object` | 제목 옆에 표시할 아이콘 컴포넌트 |

### ApModal

표시 여부는 `v-if`로 제어합니다. `autoClose`가 켜져 있으면 footer 안의 버튼을 누를 때 `close` 이벤트가 발생합니다.

```vue
<ap-modal v-if="open" iconColor="danger" @close="open = false">
  <template #icon><i class="fas fa-trash" /></template>
  <template #header>항목 삭제</template>
  <template #body>삭제한 항목은 되돌릴 수 없습니다.</template>
  <template #footer>
    <ap-button type="dismiss">취소</ap-button>
    <ap-button type="danger" @click="remove">삭제</ap-button>
  </template>
</ap-modal>
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `iconColor` | `String` | `'info'` | 아이콘 영역의 색상 type |
| `autoClose` | `Boolean` | `true` | footer 버튼 클릭 시 `close` 발생 |
| `dismissText` | `String` | 프로젝트 기본값 | 기본 footer 버튼 문구 |

- 슬롯: `icon`, `header`, `body`, `footer`. `footer` 슬롯이 없으면 닫기 버튼 하나를 표시합니다.
- 이벤트: `close`

### ApPopover

기본 슬롯에 마우스를 올리면 `text`를 표시합니다.

```vue
<ap-popover text="클립보드에 복사되었습니다">
  <ap-button buttonType="button">복사</ap-button>
</ap-popover>
```

| Prop | 타입 | 설명 |
| --- | --- | --- |
| `text` | `String` (필수) | 팝오버 내용 |

> `text`는 별도 필터링 없이 HTML로 렌더링됩니다. 사용자 입력이 아닌 신뢰할 수 있는 문자열만 전달하세요.

### ApSkeleton

```vue
<ap-skeleton :width="200" :height="20" />
<ap-skeleton type="circle" :size="48" animation="fade" />
<ap-skeleton width="100%" height="1rem" />
```

| Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `type` | `String` | `'square'` | `square`, `circle` |
| `width`, `height` | `Number`, `String` | `100`, `15` | 숫자는 px, 문자열은 CSS 값 그대로 사용 |
| `size` | `Number`, `String` | — | 너비와 높이를 함께 지정 |
| `animation` | `String` | `'wave'` | `wave`, `fade` |

## 서비스

Options API의 `$dialog`·`$toast`와 Composition API의 `useDialog()`·`useToast()`는 동일한 프로젝트 기본값을 사용합니다. `useDialog()`와 `useToast()`는 컴포넌트의 `setup()`에서 호출합니다. 서비스 호출은 전달받은 옵션 객체를 수정하지 않습니다.

### Dialog

```js
import { useDialog } from '@baw-appie/designsystem'

const dialog = useDialog()

// 메시지만 표시: 확인 버튼만 표시
await dialog.alert('저장되었습니다.')

// 확인 요청
const result = await dialog.alert({
  title: '삭제 확인',
  message: '이 항목을 삭제하시겠습니까?',
  confirmText: '삭제',
  confirmButtonType: 'danger',
  canCancel: true,
})
if (result) {
  // 확인을 누른 경우
}

// 입력 폼
const data = await dialog.form({
  title: '멤버 추가',
  forms: [
    { id: 'name', label: '이름', placeholder: '홍길동' },
    { id: 'email', label: '이메일', inputType: 'email' },
    { id: 'role', label: '권한', inputType: 'select', items: [
      { value: 'admin', label: '관리자' },
      { value: 'member', label: '멤버' },
    ] },
    { id: 'notify', label: '초대 메일 보내기', inputType: 'checkbox', value: true },
  ],
})
// data: { name, email, role, notify }, 취소하면 null
```

`dialog.form()`과 `dialog.alert()`는 같은 방식으로 동작하며, 확인 시 입력 데이터, 취소 시 `null`로 완료되는 Promise를 반환합니다. `dialog.alert('메시지')`처럼 문자열로 호출하면 프로젝트의 `canCancel` 설정과 관계없이 취소 버튼을 숨기는 기존 동작을 유지합니다.

| 옵션 | 설명 |
| --- | --- |
| `title` | 제목 |
| `message` | 본문. HTML을 사용할 수 있으며 XSS 필터링을 거칩니다 |
| `forms` | 입력 항목 목록 (아래 참고) |
| `confirmText`, `dismissText` | 버튼 문구 |
| `confirmButtonType` | 확인 버튼의 색상 type |
| `canCancel`, `canConfirm` | 취소·확인 버튼 표시 여부 |
| `onConfirm`, `onCancel` | 확인·취소 시 실행할 콜백 |

`forms` 항목에는 `id`(결과 객체의 키), `label`, `inputType`(기본 `text`, `select`, `checkbox` 또는 `ApInput`이 지원하는 type), `type`(색상 type), `placeholder`, `value`(초기값), 셀렉트용 `items` 또는 `options`를 지정합니다.

### Toast

```js
import { useToast } from '@baw-appie/designsystem'

const toast = useToast()

toast.show('저장되었습니다')
toast.success('업로드가 완료되었습니다')
toast.warning('저장 공간이 부족합니다')
toast.danger('오류가 발생했습니다')
toast.show({ text: '동기화되었습니다', type: 'info', duration: 2000 })

// 액션 버튼, 닫을 때까지 유지
const instance = await toast.show({
  text: '항목을 삭제했습니다',
  action: '되돌리기',
  handler: () => restore(),
  duration: 0,
})
instance.close()

toast.closeAll()
```

| 옵션 | 설명 |
| --- | --- |
| `text` | 메시지 |
| `type` | `success`, `info`, `warning`, `danger`. 해당 아이콘을 표시 |
| `action` | 액션 버튼 문구 |
| `handler` | 액션 버튼을 누를 때 실행할 함수 |
| `duration` | 자동 종료까지의 시간(ms). `0`이면 자동으로 닫히지 않음 |

각 호출은 `close()` 메서드를 가진 토스트 인스턴스로 완료되는 Promise를 반환합니다. `closeAll()`은 열려 있는 모든 토스트를 닫습니다.

### Options API

```js
export default {
  methods: {
    async remove() {
      const ok = await this.$dialog.alert({ title: '삭제 확인', message: '삭제하시겠습니까?' })
      if (ok) this.$toast.success('삭제되었습니다')
    },
  },
}
```

## 디렉티브

### v-ap-context-menu

마우스 오른쪽 클릭 시 사용자 정의 메뉴를 표시합니다.

```vue
<div v-ap-context-menu="[
  { label: '수정', icon: 'fas fa-pen', handler: edit },
  { label: '삭제', icon: 'fas fa-trash', handler: remove },
]">
  여기를 오른쪽 클릭하세요
</div>
```

각 항목에는 `label`, `icon`(아이콘 클래스 이름, 선택), `handler`를 지정합니다. 메뉴는 항목을 누르거나 바깥을 클릭하면 닫히며, 화면 밖으로 넘칠 경우 반대 방향으로 표시됩니다.

### v-click-outside

요소 바깥을 클릭하면 함수를 호출합니다.

```vue
<div v-click-outside="closeMenu">...</div>
```

## 아이콘과 다크 모드

- `ApAlert`, `ApInput`, 컨텍스트 메뉴의 `icon`에는 Font Awesome(`fas fa-check`) 같은 아이콘 클래스 이름을 지정합니다. 아이콘 폰트는 포함되어 있지 않으므로, 사용할 경우 프로젝트에서 직접 불러와야 합니다.
- 컴포넌트는 시스템 색상 모드(`prefers-color-scheme`)를 따라 다크 스타일로 자동 전환됩니다.

## 개발

```sh
pnpm install
pnpm serve   # 프리뷰 사이트 실행 (Vite 개발 서버)
pnpm build   # dist/에 라이브러리 빌드
```

`pnpm serve`는 모든 컴포넌트·서비스·설정을 직접 조작해 볼 수 있는 프리뷰 사이트를 실행합니다. `pnpm build`는 스타일이 포함된 `dist/designsystem3.es.mjs`를 생성합니다.

## 라이선스

[MIT](./LICENSE)
