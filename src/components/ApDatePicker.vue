<template>
  <div class="ap-date-picker" :style="adsThemeStyle" ref="root">
    <div class="ap-date-picker__input-wrapper">
      <div class="relative-container">
        <ap-input 
          inputType="text" 
          class="ap-date-picker__input"
          :class="{'ap-date-picker__input--open': isOpen}"
          v-model="formattedDate"
          :placeholder="placeholder"
          :disabled="disabled"
          readonly
          @click="toggleCalendar"
        />
        <button 
          type="button" 
          class="ap-date-picker__calendar-button"
          @click.stop="toggleCalendar"
          :disabled="disabled"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Calendar dropdown -->
    <div v-if="isOpen" class="ap-date-picker__calendar">
      <div class="ap-date-picker__calendar-header">
        <button 
          type="button" 
          class="ap-date-picker__nav-button" 
          @click.prevent="prevMonth"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <span class="ap-date-picker__month-year">
          {{ currentMonthName }} {{ currentYear }}
        </span>
        <button 
          type="button" 
          class="ap-date-picker__nav-button" 
          @click.prevent="nextMonth"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
      
      <div class="ap-date-picker__weekdays">
        <div v-for="day in weekdays" :key="day" class="ap-date-picker__weekday">
          {{ day }}
        </div>
      </div>
      
      <div class="ap-date-picker__days">
        <div 
          v-for="(day, index) in calendarDays" 
          :key="index" 
          class="ap-date-picker__day"
          :class="{
            'ap-date-picker__day--other-month': !day.isCurrentMonth,
            'ap-date-picker__day--today': day.isToday,
            'ap-date-picker__day--selected': day.isSelected,
            'ap-date-picker__day--disabled': day.isDisabled
          }"
          @click="selectDate(day)"
        >
          {{ day.day }}
        </div>
      </div>
      
      <!-- Time picker section -->
      <div v-if="enableTimePicker && selectedDate" class="ap-date-picker__time">
        <div class="ap-date-picker__time-header">
          {{ selectTimeText }}
        </div>
        <div class="ap-date-picker__time-selectors">
          <!-- Hours selector -->
          <select 
            class="ap-date-picker__time-select" 
            :value="displayedHour"
            @change="setHour($event.target.value)"
          >
            <option v-for="hour in hourOptions" :key="hour" :value="hour">
              {{ use24HourTime ? String(hour).padStart(2, '0') : hour }}
            </option>
          </select>
          
          <span class="ap-date-picker__time-separator">:</span>
          
          <!-- Minutes selector -->
          <select 
            class="ap-date-picker__time-select" 
            :value="selectedMinute"
            @change="setMinute($event.target.value)"
          >
            <option v-for="minute in minuteOptions" :key="minute" :value="minute">
              {{ String(minute).padStart(2, '0') }}
            </option>
          </select>
          
          <!-- AM/PM selector -->
          <select 
            v-if="!use24HourTime" 
            class="ap-date-picker__time-select ap-date-picker__time-period" 
            :value="selectedPeriod"
            @change="setPeriod($event.target.value)"
          >
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      </div>
      
      <div class="ap-date-picker__footer">
        <button 
          type="button" 
          class="ap-date-picker__today-button"
          @click="setToday"
        >
          {{ todayText }}
        </button>
        <button 
          type="button" 
          class="ap-date-picker__clear-button"
          @click="clearDate"
        >
          {{ clearText }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { projectDefault, usePrimaryTheme } from '../config.js'

defineOptions({ name: 'ApDatePicker' })

const DEFAULT_TIME_STEP = 15

const createCalendarDate = (year, month, day = 1) => {
  const date = new Date(0)
  date.setHours(0, 0, 0, 0)
  // The numeric Date constructor maps years 0–99 to 1900–1999.
  date.setFullYear(year, month, day)
  return date
}

const parseDate = (value) => {
  if (value == null || value === '') return null

  const dateOnly = typeof value === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value) : null
  if (dateOnly) {
    const [, year, month, day] = dateOnly
    const monthIndex = Number(month) - 1
    const dayOfMonth = Number(day)
    const date = createCalendarDate(Number(year), monthIndex, dayOfMonth)
    return date.getMonth() === monthIndex && date.getDate() === dayOfMonth ? date : null
  }

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

const calendarDay = (date) => new Date(date).setHours(0, 0, 0, 0)

const parseCalendarDay = (value) => {
  const date = parseDate(value)
  return date === null ? null : calendarDay(date)
}

const props = defineProps({
  todayText: {
    type: String,
    default: () => projectDefault('datePicker', 'todayText')
  },
  clearText: {
    type: String,
    default: () => projectDefault('datePicker', 'clearText')
  },
  selectTimeText: {
    type: String,
    default: () => projectDefault('datePicker', 'selectTimeText')
  },
  modelValue: {
    type: [Date, String, Number],
    default: null
  },
  placeholder: {
    type: String,
    default: () => projectDefault('datePicker', 'placeholder')
  },
  format: {
    type: String,
    default: 'YYYY-MM-DD'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  minDate: {
    type: [Date, String],
    default: null
  },
  maxDate: {
    type: [Date, String],
    default: null
  },
  enableTimePicker: {
    type: Boolean,
    default: false
  },
  use24HourTime: {
    type: Boolean,
    default: false
  },
  timeStep: {
    type: Number,
    default: DEFAULT_TIME_STEP
  }
})

const emit = defineEmits(['update:modelValue', 'change'])
const { adsThemeStyle } = usePrimaryTheme(props)
const root = ref(null)
const isOpen = ref(false)
const currentDate = ref(new Date())
const selectedDate = ref(null)
const selectedHour = ref(0)
const selectedMinute = ref(0)
const displayedHour = computed(() => props.use24HourTime ? selectedHour.value : (selectedHour.value % 12 || 12))
const selectedPeriod = computed(() => selectedHour.value >= 12 ? 'PM' : 'AM')
const minDay = computed(() => parseCalendarDay(props.minDate))
const maxDay = computed(() => parseCalendarDay(props.maxDate))
const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const syncSelectedTime = (date) => {
  selectedHour.value = date.getHours()
  selectedMinute.value = date.getMinutes()
}

const formattedDate = computed(() => {
  if (!selectedDate.value) return ''

  const date = selectedDate.value
  const year = date.getFullYear()
  const yearText = year < 0 ? String(year) : String(year).padStart(4, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  let dateStr = ''
  if (props.format === 'MM/DD/YYYY') {
    dateStr = `${month}/${day}/${yearText}`
  } else if (props.format === 'DD/MM/YYYY') {
    dateStr = `${day}/${month}/${yearText}`
  } else {
    dateStr = `${yearText}-${month}-${day}`
  }

  if (props.enableTimePicker) {
    const minutes = String(selectedMinute.value).padStart(2, '0')
    if (props.use24HourTime) {
      const hours = String(displayedHour.value).padStart(2, '0')
      dateStr += ` ${hours}:${minutes}`
    } else {
      dateStr += ` ${displayedHour.value}:${minutes} ${selectedPeriod.value}`
    }
  }

  return dateStr
})

const currentYear = computed(() => currentDate.value.getFullYear())
const currentMonth = computed(() => currentDate.value.getMonth())
const currentMonthName = computed(() => {
  return createCalendarDate(currentYear.value, currentMonth.value).toLocaleString('default', { month: 'long' })
})

const isToday = (date) => {
  const today = new Date()
  return date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
}

const isSelected = (date) => {
  if (!selectedDate.value) return false
  return date.getDate() === selectedDate.value.getDate() &&
    date.getMonth() === selectedDate.value.getMonth() &&
    date.getFullYear() === selectedDate.value.getFullYear()
}

const isDisabled = (date) => {
  const day = calendarDay(date)
  return (minDay.value !== null && day < minDay.value) ||
    (maxDay.value !== null && day > maxDay.value)
}

const calendarDays = computed(() => {
  const days = []
  const firstDayOfMonth = createCalendarDate(currentYear.value, currentMonth.value)
  const lastDayOfMonth = createCalendarDate(currentYear.value, currentMonth.value + 1, 0)
  const firstWeekDay = firstDayOfMonth.getDay()
  const previousMonth = createCalendarDate(currentYear.value, currentMonth.value, 0)

  for (let i = firstWeekDay - 1; i >= 0; i--) {
    const day = previousMonth.getDate() - i
    const date = createCalendarDate(currentYear.value, currentMonth.value - 1, day)
    days.push({
      day,
      date,
      isCurrentMonth: false,
      isToday: isToday(date),
      isSelected: isSelected(date),
      isDisabled: isDisabled(date)
    })
  }

  for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
    const date = createCalendarDate(currentYear.value, currentMonth.value, day)
    days.push({
      day,
      date,
      isCurrentMonth: true,
      isToday: isToday(date),
      isSelected: isSelected(date),
      isDisabled: isDisabled(date)
    })
  }

  const remainingDays = 42 - days.length
  for (let day = 1; day <= remainingDays; day++) {
    const date = createCalendarDate(currentYear.value, currentMonth.value + 1, day)
    days.push({
      day,
      date,
      isCurrentMonth: false,
      isToday: isToday(date),
      isSelected: isSelected(date),
      isDisabled: isDisabled(date)
    })
  }

  return days
})

const hourOptions = computed(() => {
  const hours = []
  const maxHour = props.use24HourTime ? 23 : 12
  const minHour = props.use24HourTime ? 0 : 1
  for (let i = minHour; i <= maxHour; i++) hours.push(i)
  return hours
})

const minuteOptions = computed(() => {
  const { timeStep } = props
  const step = Number.isInteger(timeStep) && timeStep > 0 ? timeStep : DEFAULT_TIME_STEP
  const minutes = []
  for (let minute = 0; minute < 60; minute += step) minutes.push(minute)
  if (!minutes.includes(selectedMinute.value)) {
    minutes.push(selectedMinute.value)
    minutes.sort((a, b) => a - b)
  }
  return minutes
})

const toggleCalendar = () => {
  if (!props.disabled) isOpen.value = !isOpen.value
}

const closeCalendar = () => {
  isOpen.value = false
}

const prevMonth = () => {
  currentDate.value = createCalendarDate(currentYear.value, currentMonth.value - 1)
}

const nextMonth = () => {
  currentDate.value = createCalendarDate(currentYear.value, currentMonth.value + 1)
}

const applyTimeToDate = () => {
  if (!selectedDate.value) return
  const dateWithTime = new Date(selectedDate.value)
  dateWithTime.setHours(selectedHour.value, selectedMinute.value, 0)
  selectedDate.value = dateWithTime
  syncSelectedTime(dateWithTime)
  emit('update:modelValue', dateWithTime)
  emit('change', dateWithTime)
}

const selectDate = (day) => {
  if (day.isDisabled) return
  selectedDate.value = new Date(day.date)
  currentDate.value = new Date(day.date)
  if (props.enableTimePicker) {
    applyTimeToDate()
  } else {
    emit('update:modelValue', selectedDate.value)
    emit('change', selectedDate.value)
    closeCalendar()
  }
}

const setToday = () => {
  const today = new Date()
  if (isDisabled(today)) return
  selectedDate.value = today
  currentDate.value = today
  if (props.enableTimePicker) syncSelectedTime(today)
  emit('update:modelValue', selectedDate.value)
  emit('change', selectedDate.value)
  if (!props.enableTimePicker) closeCalendar()
}

const clearDate = () => {
  selectedDate.value = null
  emit('update:modelValue', null)
  emit('change', null)
  closeCalendar()
}

const handleClickOutside = (event) => {
  if (root.value && !root.value.contains(event.target)) closeCalendar()
}

const setHour = (hour) => {
  const value = parseInt(hour, 10)
  if (!Number.isInteger(value) || value < 0 || value > 23) return

  selectedHour.value = !props.use24HourTime && value <= 12
    ? value % 12 + (selectedPeriod.value === 'PM' ? 12 : 0)
    : value
  applyTimeToDate()
}

const setMinute = (minute) => {
  const value = parseInt(minute, 10)
  if (!Number.isInteger(value) || value < 0 || value >= 60) return

  selectedMinute.value = value
  applyTimeToDate()
}

const setPeriod = (period) => {
  if (period !== 'AM' && period !== 'PM') return
  if (!props.use24HourTime) {
    selectedHour.value = selectedHour.value % 12 + (period === 'PM' ? 12 : 0)
  }
  applyTimeToDate()
}

watch(() => props.modelValue, (value) => {
  const date = parseDate(value)
  if (!date) {
    selectedDate.value = null
    return
  }

  selectedDate.value = date
  currentDate.value = date
  syncSelectedTime(date)
}, { immediate: true })

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

defineExpose({
  toggleCalendar,
  closeCalendar,
  prevMonth,
  nextMonth,
  selectDate,
  setToday,
  clearDate,
  isToday,
  isSelected,
  isDisabled,
  handleClickOutside,
  setHour,
  setMinute,
  setPeriod,
  applyTimeToDate,
})
</script>

<style lang="postcss">
.ap-date-picker {
  position: relative;
  display: inline-block;
  width: 100%;
}

.ap-date-picker__input-wrapper {
  position: relative;
}

.ap-date-picker__calendar-button {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: currentColor;
  opacity: 0.7;
  transition: opacity 0.2s;
  z-index: 2;
}

.ap-date-picker__calendar-button:hover {
  opacity: 1;
}

.ap-date-picker__calendar-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ap-date-picker__calendar {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 100;
  width: 280px;
  margin-top: 4px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);

  @media (prefers-color-scheme: dark) {
    background: #1a202c;
    border-color: #2d3748;
  }
}

.ap-date-picker__calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border-bottom: 1px solid #e2e8f0;

  @media (prefers-color-scheme: dark) {
    border-color: #2d3748;
  }
}

.ap-date-picker__month-year {
  font-weight: 600;
}

.ap-date-picker__nav-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: #4a5568;
  transition: background-color 0.2s;

  @media (prefers-color-scheme: dark) {
    color: #e2e8f0;
  }
}

.ap-date-picker__nav-button:hover {
  background-color: #edf2f7;

  @media (prefers-color-scheme: dark) {
    background-color: #2d3748;
  }
}

.ap-date-picker__weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 8px 0;
  border-bottom: 1px solid #e2e8f0;

  @media (prefers-color-scheme: dark) {
    border-color: #2d3748;
  }
}

.ap-date-picker__weekday {
  text-align: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: #718096;
}

.ap-date-picker__days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 8px;
}

.ap-date-picker__day {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  font-size: 0.875rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.ap-date-picker__day:hover:not(.ap-date-picker__day--disabled):not(.ap-date-picker__day--selected) {
  background-color: #edf2f7;

  @media (prefers-color-scheme: dark) {
    background-color: #2d3748;
  }
}

.ap-date-picker__day--other-month {
  color: #a0aec0;

  @media (prefers-color-scheme: dark) {
    color: #718096;
  }
}

.ap-date-picker__day--today {
  font-weight: 600;
}

.ap-date-picker__day--selected {
  background-color: rgb(var(--ap-primary-500, 66 153 225));
  color: white;

  @media (prefers-color-scheme: dark) {
    background-color: rgb(var(--ap-primary-600, 49 130 206));
  }
}

.ap-date-picker__day--disabled {
  color: #cbd5e0;
  cursor: not-allowed;
  opacity: 0.5;

  @media (prefers-color-scheme: dark) {
    color: #718096;
  }
}

.ap-date-picker__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-top: 1px solid #e2e8f0;

  @media (prefers-color-scheme: dark) {
    border-color: #2d3748;
  }
}

.ap-date-picker__today-button,
.ap-date-picker__clear-button {
  background: transparent;
  border: none;
  font-size: 0.875rem;
  color: rgb(var(--ap-primary-500, 66 153 225));
  cursor: pointer;
  transition: opacity 0.2s;

  @media (prefers-color-scheme: dark) {
    color: rgb(var(--ap-primary-300, 99 179 237));
  }
}

.ap-date-picker__today-button:hover,
.ap-date-picker__clear-button:hover {
  opacity: 0.8;
}

/* Time picker styles */
.ap-date-picker__time {
  padding: 12px;
  border-top: 1px solid #e2e8f0;

  @media (prefers-color-scheme: dark) {
    border-color: #2d3748;
  }
}

.ap-date-picker__time-header {
  font-weight: 600;
  margin-bottom: 8px;
  font-size: 0.875rem;
}

.ap-date-picker__time-selectors {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.ap-date-picker__time-select {
  background-color: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 0.875rem;
  appearance: none;
  cursor: pointer;
  min-width: 60px;
  text-align: center;

  @media (prefers-color-scheme: dark) {
    background-color: #2d3748;
    border-color: #4a5568;
    color: #e2e8f0;
  }
}

.ap-date-picker__time-period {
  min-width: 50px;
}

.ap-date-picker__time-separator {
  font-weight: 600;
  font-size: 1rem;
}
</style>
