<template lang="pug">
div.app.p-5
	h1.text-3xl.font-bold AppieDesignSystem Test Page
	hr.my-2

	.flex.gap-3
		ap-skeleton(type="circle" :size="40")
		.space-y-2
			ap-skeleton(type="square" :width="150")
			ap-skeleton(type="square" :width="150")

	h2.text-2xl.font-semibold.py-2 ap-button
	ap-popover.spacer-left(text="Test" v-ap-context-menu="testMenu")
		ap-button(@click="showDialogToast") Default
	ap-popover.spacer-left(text="홍팜바보\n애피천재\n\n홍팜은 바보에요")
		ap-button(@click="showDialogForm" type="success") Success
	ap-button.spacer-left(@click="showAlert('Info Button Clicked')" type="info") Info
	ap-button.spacer-left(@click="showAlert('Warning Button Clicked')" type="warning") Warning
	ap-button.spacer-left(@click="showAlert('Danger Button Clicked')" type="danger") Danger
	ap-button.spacer-left(@click="showAlert('Dismiss Button Clicked')" type="dismiss" v-ap-context-menu="testMenu") Dismiss
	ap-button.spacer-left(@click="setLoading" :disabled="isLoading" :isLoading="isLoading") Disabled
	ap-button.w-full.mt-2(@click="setLoading" :disabled="isLoading" :isLoading="isLoading")
		i.fas.fa-plus
		| Button with Icon

	h2.text-2xl.font-semibold.py-2 ap-button with light
	ap-button.spacer-left(@click="compositionDialog()" type="default light") Default
	ap-button.spacer-left(@click="compositionToast()" type="success light") Success
	ap-button.spacer-left(@click="showAlert('Info Button Clicked')" type="info light") Info
	ap-button.spacer-left(@click="showAlert('Warning Button Clicked')" type="warning light") Warning
	ap-button.spacer-left(@click="showAlert('Danger Button Clicked')" type="danger light") Danger
	ap-button.spacer-left(@click="showAlert('Dismiss Button Clicked')" type="dismiss light") Dismiss
	ap-button.spacer-left(@click="setLoading" :disabled="isLoading" :isLoading="isLoading" type="default light") Disabled

	h2.text-2xl.font-semibold.py-2 ap-big-button
	ap-big-button.spacer-left(@click="toast.show('Default Button Clicked')") Default
	ap-big-button.spacer-left(@click="toast.show({ type: 'success', text: 'Success Button Clicked', action: 'action' })" type="success") Success
	ap-big-button.spacer-left(@click="toast.show({ type: 'info', text: 'Info Button Clicked'})" type="info") Info
	ap-big-button.spacer-left(@click="toast.show({ type: 'warning', text: 'Warning Button Clicked'})" type="warning") Warning
	ap-big-button.spacer-left(@click="toast.show({ type: 'danger', text: 'Danger Button Clicked'})" type="danger") Danger
	ap-big-button.spacer-left(@click="toast.show({ type: 'dismiss', text: 'Dismiss Button Clicked'})" type="dismiss") Dismiss
	ap-big-button.spacer-left(@click="setLoading" :disabled="isLoading" :isLoading="isLoading" v-ap-context-menu="testMenu") Disabled
	br
	ap-big-button.w-full.mt-2(@click="setLoading" :disabled="isLoading" :isLoading="isLoading")
		i.fas.fa-plus
		| Button with Icon


	h2.text-2xl.font-semibold.py-2 ap-input
	p.pb-2 Input string: {{ inputString }}
	ap-input.spacer-top(placeholder="Default" v-model="inputString" prefix="https://" suffix=".mcsv.kr")
	ap-input.spacer-top(placeholder="Default with Icon" icon="far fa-search" v-model="inputString")
	ap-input.spacer-top(type="default gray" placeholder="Default Gray" v-model="inputString")
	ap-input.spacer-top(type="success" placeholder="Success" v-model="inputString")
	ap-input.spacer-top(type="success" placeholder="Success with Password inputType" inputType="password" v-model="inputString")
	ap-input.spacer-top(type="info" placeholder="Info" v-model="inputString")
	ap-input.spacer-top(type="warning" placeholder="Warning" v-model="inputString")
	ap-input.spacer-top(type="danger" placeholder="Danger" v-model="inputString")
	ap-input.spacer-top(type="dismiss" placeholder="Dismiss" v-model="inputString" @keypress="onlyNumber" @input="showAlert($event.target.value)" :disabled="true")
	ap-input.spacer-top(type="danger" placeholder="Danger with Textarea inputType" inputType="textarea" v-model="inputString")
	ap-input.spacer-top(inputType="custom")
		p #[strong ap-input] with custom
	p.spacer-top Input string: {{ inputString2 }}
	div
		ap-input(type="default" v-model="inputString2" inputType="checkbox" placeholder="[필수] 만 19세 이상입니다" @change="toast.show({ type: 'success', text: 'Success Button Clicked', action: 'action' })")
		ap-input(type="default" v-model="inputString2" inputType="checkbox")
			template(#checkboxLabel)
				span #CheckboxLabel
	.flex.spacer-top
		ap-input.spacer-left(type="default" v-model="inputString2" inputType="checkbox")
		ap-input.spacer-left(type="success" v-model="inputString2" inputType="checkbox")
		ap-input.spacer-left(type="info" v-model="inputString2" inputType="checkbox")
		ap-input.spacer-left(type="warning" v-model="inputString2" inputType="checkbox")
		ap-input.spacer-left(type="danger" v-model="inputString2" inputType="checkbox" @change="showAlert(inputString2)")
	p.spacer-top Input string: {{ inputString4 }}
	.flex.spacer-top
		ap-input.spacer-left(type="default" v-model="inputString4" name="inputRadio" radioValue="a" inputType="radio" @change="toast.show({ type: 'success', text: 'a', action: 'action' })")
		ap-input.spacer-left(type="success" v-model="inputString4" name="inputRadio" radioValue="b" inputType="radio" @change="toast.show({ type: 'success', text: 'b', action: 'action' })")

	h2.text-2xl.font-semibold.py-2 ap-input with inputType="file"
	ap-input.spacer-top(inputType="file" v-model="inputFile")
	ap-input.spacer-top(inputType="file" accept=".jar" v-model="inputFile" selectText="JAR 파일을 선택하세요")

	h2.text-2xl.font-semibold.py-2 ap-input with inputType="filearea"
	ap-input.spacer-top(inputType="filearea" v-model="inputFile2")

	h2.text-2xl.font-semibold.py-2 ap-alert
	.grid.grid-cols-4.gap-2
		ap-alert Default alert
		ap-alert(type="default" icon="fas fa-exclamation-triangle") Default alert with Icon
		ap-alert(type="success" icon="fas fa-exclamation-triangle") Success alert with Icon
		ap-alert(type="info" icon="fas fa-exclamation-triangle") Info alert with Icon
		ap-alert(type="warning" icon="fas fa-exclamation-triangle") Warning alert with Icon
		ap-alert(type="danger" icon="fas fa-exclamation-triangle") Danger alert with Icon
		ap-alert(type="dismiss" icon="fas fa-exclamation-triangle") Dismiss alert with Icon


	h2.text-2xl.font-semibold.py-2 ap-select
	p.pb-2 Input select: {{ inputString3 }}
	ap-select(:options='{ "카드": "신용/체크 카드", "가상계좌": "가상계좌", "문화상품권": "문화상품권" }' icon="https://pay.stella-it.com/payMethod/" :iconReverse="true" v-model='inputString3' placeholder='결제수단을 선택해주세요.')
	p.py-2 Input searchable select: {{ searchableSelectValue }}
	ap-select(:options='{ "카드": "신용/체크 카드", "가상계좌": "가상계좌", "문화상품권": "문화상품권" }' v-model='searchableSelectValue' searchable search-placeholder='결제수단 검색' placeholder='결제수단을 검색해서 선택해주세요.')
	img(src="https://fastly.picsum.photos/id/193/200/300.jpg?hmac=b5ZG1TfdndbrnQ8UJbIu-ykB2PRWv0QpHwehH0pqMgE")



	h2.text-2xl.font-semibold.py-2 ap-tabs & ap-tabs-item
	ap-button.mt-2(@click="setLoading" :disabled="isLoading" :isLoading="isLoading") Loading
	ap-tabs(@label-selected="selectHandler" :prerender="true")
		ap-tabs-item(label="Test" value="test...")
			p It's test
		ap-tabs-item(v-for="(item, index) in items" :label="item.label" :value="item.value" :key="item.value + index")
			p Selected Tab label: {{ item.label }} / Tab value: {{ item.value }}
		ap-tabs-item(label="Loading" value="loading..." :hidden="isLoading")
			p I'm loading...



	h2.text-2xl.font-semibold.py-2 ap-table {{ tablePage }} 

	ap-table(v-model:page="tablePage" :listArray="tableValue")
		template(#header)
			tr
				th ID
				th Nickname
				th Email
				th Babo
				th Action
		template(#body="value")
			tr(v-for="v in value.data")
				td.primary {{ v.id }}
				td {{ v.nickname }}
				td {{ v.mail }}
				td {{ v.babo }}
				td
					ap-button(type="danger small") 삭제

	.h-64

	h2.text-2xl.font-semibold.py-2 ap-date-picker
	p.pb-2 Selected date: {{ selectedDate ? formatDate(selectedDate) : '선택된 날짜 없음' }}
	ap-date-picker.spacer-top(v-model="selectedDate" placeholder="날짜를 선택해주세요" format="YYYY-MM-DD" enable-time-picker :use24-hour-time="false" :time-step="15")
	ap-date-picker.spacer-top(v-model="selectedDateWithMinMax" placeholder="2026-01-01 ~ 2026-12-31" format="YYYY-MM-DD" :min-date="minDate" :max-date="maxDate")
	.flex.gap-4.mt-4
		div
			p.font-semibold 시작일
			ap-date-picker(v-model="startDate" placeholder="시작일" format="YYYY-MM-DD")
		div
			p.font-semibold 종료일
			ap-date-picker(v-model="endDate" placeholder="종료일" format="YYYY-MM-DD" :min-date="startDate")

</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useDialog, useToast } from './main.module.js'

defineOptions({ name: 'App' })

const dialog = useDialog()
const toast = useToast()
const isLoading = ref(false)
const inputString = ref('Test')
const inputString2 = ref(true)
const inputString3 = ref('')
const inputString4 = ref('b')
const searchableSelectValue = ref('')
const inputFile = ref(null)
const inputFile2 = ref(null)
const selectedDate = ref(null)
const selectedDateWithMinMax = ref(null)
const startDate = ref(null)
const endDate = ref(null)
const minDate = ref(new Date(2026, 0, 1))
const maxDate = ref(new Date(2026, 11, 31))
const testMenu = ref(Array(15).fill({ icon: 'fas fa-exclamation-triangle', label: 'Test', handler: () => alert('Test') }))
const items = ref([
  { label: 'hongfarm', value: 'winstar0070' },
  { label: 'Baw_Appie', value: 'pp121324' },
  { label: 'LDM', value: 'umanle SRL' },
  { label: 'Make overflow', value: 'XD' },
])
const tablePage = ref(0)
const tableValue = ref([
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
  { id: 'BawAppie', mail: 'BawAppie@stella-it.com', nickname: 'Baw_Appie', babo: false },
  { id: 'ldmsys', mail: 'ldmsys@stella-it.com', nickname: 'idmsys', babo: true },
  { id: 'alex4386', mail: 'alex4386@stella-it.com', nickname: 'Alex4386', babo: true },
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
  { id: 'winstar0070', mail: 'winstar0070@stella-it.com', nickname: 'Hongfarm', babo: true },
])

const compositionDialog = () => {
  return dialog.alert({ title: 'OK!', message: 'Default Button Clicked.', canCancel: true, confirmText: 'Back' })
}

const compositionToast = () => toast.show('Default Button Clicked')

const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const showDialogToast = () => {
  toast.show({ type: 'success', text: 'Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah Blah', action: 'action', duration: 99999 })
  dialog.alert({ title: 'OK!', message: 'Default Button Clicked<br><span style="color: red !important;">This is Style Tag</span>.', canCancel: true, confirmText: 'Back' })
}

const showDialogForm = async () => {
  const data = await dialog.form({
    title: 'Test form',
    message: 'This is a test form',
    forms: [
      { id: 'text_test', label: 'Test1', placeholder: 'Placeholder1', type: 'warning', inputType: 'text' },
      { id: 'textarea_test', label: 'Test2', placeholder: 'Placeholder2', value: 'textarea value', inputType: 'textarea' },
      { id: 'select_test', label: 'Test3', placeholder: 'Placeholder3', value: 'option_1', options: { option_1: 'Option 1', option_2: 'Option 2' }, inputType: 'select' },
      { id: 'checkbox_test', label: 'Test4', placeholder: 'Placeholder4', value: false, inputType: 'checkbox' },
    ],
  })
  console.log(data)
}

const selectHandler = (selected) => {
  console.log('Selected value: ' + selected.value)
}

const showAlert = (msg) => {
  alert(msg)
}

const setLoading = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
  }, 1000)
}

const onlyNumber = (evt) => {
  evt = evt || window.event
  const charCode = evt.which || evt.keyCode
  if ((charCode > 31 && (charCode < 48 || charCode > 57)) && charCode !== 46) {
    evt.preventDefault()
  } else {
    return true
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
	font-family: "proxima-soft", "NanumSquare";
}

.spacer-left + .spacer-left {
	margin-left: 10px;
}

.spacer-top + .spacer-top {
	margin-top: 10px;
}

@media (prefers-color-scheme: dark) {
	body {
		@apply bg-black;
		color: white;
	}
}
</style>
