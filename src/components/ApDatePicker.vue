<template>
  <div class="ap-date-picker" :style="adsThemeStyle">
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
            :value="selectedHour"
            @change="setHour($event.target.value)"
          >
            <option v-for="hour in hourOptions" :key="hour" :value="hour">
              {{ use24HourTime ? String(hour).padStart(2, '0') : (hour === 0 ? '12' : hour) }}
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

<script>
import { primaryThemeMixin, projectDefault } from '../config.js'

export default {
  name: 'ApDatePicker',
  mixins: [primaryThemeMixin],
  props: {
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
      default: 15  // minutes
    }
  },
  data() {
    return {
      isOpen: false,
      currentDate: this.modelValue ? new Date(this.modelValue) : new Date(),
      selectedDate: this.modelValue ? new Date(this.modelValue) : null,
      selectedHour: this.modelValue ? new Date(this.modelValue).getHours() : 0,
      selectedMinute: this.modelValue ? new Date(this.modelValue).getMinutes() : 0,
      selectedPeriod: this.modelValue ? (new Date(this.modelValue).getHours() >= 12 ? 'PM' : 'AM') : 'AM',
      weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
    };
  },
  computed: {
    formattedDate() {
      if (!this.selectedDate) return '';
      
      const date = this.selectedDate;
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      
      let dateStr = '';
      
      if (this.format === 'YYYY-MM-DD') {
        dateStr = `${year}-${month}-${day}`;
      } else if (this.format === 'MM/DD/YYYY') {
        dateStr = `${month}/${day}/${year}`;
      } else if (this.format === 'DD/MM/YYYY') {
        dateStr = `${day}/${month}/${year}`;
      } else {
        dateStr = `${year}-${month}-${day}`;
      }
      
      // Add time if time picker is enabled
      if (this.enableTimePicker && this.selectedDate) {
        let hours = this.selectedHour;
        let minutes = String(this.selectedMinute).padStart(2, '0');
        
        if (this.use24HourTime) {
          hours = String(hours).padStart(2, '0');
          dateStr += ` ${hours}:${minutes}`;
        } else {
          const period = this.selectedPeriod;
          hours = hours % 12 || 12; // Convert 0 to 12 for 12-hour format
          dateStr += ` ${hours}:${minutes} ${period}`;
        }
      }
      
      return dateStr;
    },
    currentYear() {
      return this.currentDate.getFullYear();
    },
    currentMonth() {
      return this.currentDate.getMonth();
    },
    currentMonthName() {
      return new Date(this.currentYear, this.currentMonth).toLocaleString('default', { month: 'long' });
    },
    calendarDays() {
      const days = [];
      
      // Get first day of the month
      const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1);
      const lastDayOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0);
      
      // Get days from previous month to fill first week
      const firstWeekDay = firstDayOfMonth.getDay();
      const prevMonth = new Date(this.currentYear, this.currentMonth, 0);
      
      for (let i = firstWeekDay - 1; i >= 0; i--) {
        const day = prevMonth.getDate() - i;
        const date = new Date(this.currentYear, this.currentMonth - 1, day);
        days.push({
          day,
          date,
          isCurrentMonth: false,
          isToday: this.isToday(date),
          isSelected: this.isSelected(date),
          isDisabled: this.isDisabled(date)
        });
      }
      
      // Current month days
      for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
        const date = new Date(this.currentYear, this.currentMonth, day);
        days.push({
          day,
          date,
          isCurrentMonth: true,
          isToday: this.isToday(date),
          isSelected: this.isSelected(date),
          isDisabled: this.isDisabled(date)
        });
      }
      
      // Next month days to fill calendar
      const remainingDays = 42 - days.length; // 6 rows * 7 days = 42
      for (let day = 1; day <= remainingDays; day++) {
        const date = new Date(this.currentYear, this.currentMonth + 1, day);
        days.push({
          day,
          date,
          isCurrentMonth: false,
          isToday: this.isToday(date),
          isSelected: this.isSelected(date),
          isDisabled: this.isDisabled(date)
        });
      }
      
      return days;
    },
    hourOptions() {
      const hours = [];
      const maxHour = this.use24HourTime ? 23 : 12;
      const minHour = this.use24HourTime ? 0 : 1;
      
      for (let i = minHour; i <= maxHour; i++) {
        hours.push(i);
      }
      
      return hours;
    },
    minuteOptions() {
      const minutes = [];
      const step = this.timeStep;
      
      for (let i = 0; i < 60; i += step) {
        minutes.push(i);
      }
      
      return minutes;
    }
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    toggleCalendar() {
      if (!this.disabled) {
        this.isOpen = !this.isOpen;
      }
    },
    closeCalendar() {
      this.isOpen = false;
    },
    prevMonth() {
      this.currentDate = new Date(this.currentYear, this.currentMonth - 1, 1);
    },
    nextMonth() {
      this.currentDate = new Date(this.currentYear, this.currentMonth + 1, 1);
    },
    selectDate(day) {
      if (day.isDisabled) return;
      
      // Create a new date object with the selected date
      this.selectedDate = new Date(day.date);
      this.currentDate = new Date(day.date);
      
      // If time picker is enabled, we want to keep the current time selection
      // otherwise just close the calendar
      if (this.enableTimePicker) {
        this.applyTimeToDate();
      } else {
        this.$emit('update:modelValue', this.selectedDate);
        this.$emit('change', this.selectedDate);
        this.closeCalendar();
      }
    },
    setToday() {
      const today = new Date();
      if (this.isDisabled(today)) return;
      
      this.selectedDate = today;
      this.currentDate = today;
      
      if (this.enableTimePicker) {
        this.selectedHour = today.getHours();
        this.selectedMinute = today.getMinutes();
        this.selectedPeriod = today.getHours() >= 12 ? 'PM' : 'AM';
      }
      
      this.$emit('update:modelValue', this.selectedDate);
      this.$emit('change', this.selectedDate);
      
      if (!this.enableTimePicker) {
        this.closeCalendar();
      }
    },
    clearDate() {
      this.selectedDate = null;
      this.$emit('update:modelValue', null);
      this.$emit('change', null);
      this.closeCalendar();
    },
    isToday(date) {
      const today = new Date();
      return date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();
    },
    isSelected(date) {
      if (!this.selectedDate) return false;
      
      return date.getDate() === this.selectedDate.getDate() &&
        date.getMonth() === this.selectedDate.getMonth() &&
        date.getFullYear() === this.selectedDate.getFullYear();
    },
    isDisabled(date) {
      // Check if date is within min/max range
      if (this.minDate) {
        const min = new Date(this.minDate);
        if (date < min) return true;
      }
      
      if (this.maxDate) {
        const max = new Date(this.maxDate);
        if (date > max) return true;
      }
      
      return false;
    },
    handleClickOutside(event) {
      if (this.$el && !this.$el.contains(event.target)) {
        this.closeCalendar();
      }
    },
    setHour(hour) {
      this.selectedHour = parseInt(hour);
      this.applyTimeToDate();
    },
    setMinute(minute) {
      this.selectedMinute = parseInt(minute);
      this.applyTimeToDate();
    },
    setPeriod(period) {
      this.selectedPeriod = period;
      this.applyTimeToDate();
    },
    applyTimeToDate() {
      if (!this.selectedDate) return;
      
      const dateWithTime = new Date(this.selectedDate);
      
      // Calculate the actual hour based on 24-hour time or AM/PM
      let hour = this.selectedHour;
      if (!this.use24HourTime) {
        if (this.selectedPeriod === 'PM' && hour < 12) {
          hour += 12;
        } else if (this.selectedPeriod === 'AM' && hour === 12) {
          hour = 0;
        }
      }
      
      dateWithTime.setHours(hour);
      dateWithTime.setMinutes(this.selectedMinute);
      dateWithTime.setSeconds(0);
      
      this.selectedDate = dateWithTime;
      this.$emit('update:modelValue', dateWithTime);
      this.$emit('change', dateWithTime);
    }
  },
  watch: {
    modelValue(newVal) {
      this.selectedDate = newVal ? new Date(newVal) : null;
      if (newVal) {
        this.currentDate = new Date(newVal);
        // Also update the time properties
        const date = new Date(newVal);
        this.selectedHour = date.getHours();
        this.selectedMinute = date.getMinutes();
        this.selectedPeriod = date.getHours() >= 12 ? 'PM' : 'AM';
      }
    }
  }
};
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
