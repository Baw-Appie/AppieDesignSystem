<template lang="pug">
.loader(:class="loaderClass" :style="loaderStyle")
</template>

<script setup>
import { computed } from 'vue'

defineOptions({ name: 'ApSkeleton' })

const props = defineProps({
  type: {
    type: String,
    default: 'square',
    validator: (value) => {
      return ['square', 'circle'].includes(value)
    }
  },
  size: {
    type: [Number, String],
  },
  animation: {
    type: String,
    default: 'wave',
  },
  height: {
    type: [Number, String],
    default: 15
  },
  width: {
    type: [Number, String],
    default: 100
  },
})

const loaderClass = computed(() => {
  let result = `animation-${props.animation}`
  if (props.type === 'circle') result += ' circle'
  else if (props.type === 'square') result += ' square'
  return result
})

const loaderWidth = computed(() => props.size || props.width)
const loaderHeight = computed(() => props.size || props.height)
const loaderStyle = computed(() => ({
  width: typeof loaderWidth.value === 'number' ? `${loaderWidth.value}px` : loaderWidth.value,
  height: typeof loaderHeight.value === 'number' ? `${loaderHeight.value}px` : loaderHeight.value,
}))
</script>

<style lang="postcss" scoped>
.loader {
	@apply w-fit overflow-hidden relative;
  --gradient-color: rgba(255, 255, 255, 0.5);
  background-color: rgba(0, 0, 0, 0.12);

  &.circle {
	  @apply rounded-full;
  }

  &.square {
	  @apply rounded-lg;
  }

	&::before {
	  content: "";
	  @apply inset-0 block absolute;
	}
}

@media(prefers-color-scheme: dark) {
	.loader {
	  background-color: rgba(255, 255, 255, 0.1);
		--gradient-color: rgba(255, 255, 255, 0.1);
	}
}

@keyframes fade {
  0% {
    @apply opacity-100;
  }
  50% {
    @apply opacity-40;
  }
  100% {
    @apply opacity-100;
  }
}
@keyframes wave {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}
.animation-fade {
  animation: fade 1.5s linear .5s infinite;
}
.animation-wave::before {
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
  background: linear-gradient(90deg, transparent, var(--gradient-color), transparent);
  animation: wave 1.5s linear .5s infinite;
}
</style>
