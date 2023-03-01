<template lang="pug">
.loader(:class="loaderClass" :style="loaderStyle")
</template>

<script>
export default {
	name: "ApSkeleton",
  props: {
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
  },
  computed: {
  	loaderClass() {
  		let result = `animation-${this.animation}`
  		if(this.type === "circle") result += " circle"
  		else if(this.type == "square") result += " square"
  		return result
  	},
  	loaderStyle() {
      return {
        width:  typeof this.loaderWidth === 'number' ? `${this.loaderWidth}px` : this.loaderWidth,
        height: typeof this.loaderHeight === 'number' ? `${this.loaderHeight}px` : this.loaderHeight,
      }
  	},
    loaderWidth() {
      if (this.size) return this.size
      else return this.width
    },
    loaderHeight() {
      if (this.size) return this.size
      else return this.height
    }
  },
}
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