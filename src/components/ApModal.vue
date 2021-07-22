<template lang="pug">
  transition(name='modal')
    .modal-mask
      .modal-wrapper
        .modal-container.bg-white
          .modal-header
            slot(name='header')
              | default header
          .modal-body
            slot(name='body')
              | default body
          .modal-footer
            slot(name='footer')
              .button-flex
                ap-button(@click="$emit('close')") Dismiss
</template>

<script>
export default {
  name: "ApModal",
  props: {}
}
</script>

<style lang="postcss" scoped>
.title {
  @apply text-2xl font-bold
}
.button-flex {
  @apply flex justify-end;
}
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, .5);
  display: table;
  transition: opacity .3s ease;
  z-index: 9999;
}

.modal-wrapper {
  display: table-cell;
  vertical-align: middle;
}

.modal-container {
  width: 30rem;
  max-width: 90vw;
  margin: 0px auto;
  padding: 20px 25px;
  border-radius: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
  transition: all .3s ease;
  box-sizing: border-box;
  background-color: white;
}

.modal-body {
  margin: 20px 0;
}

.modal-enter {
  opacity: 0;
}

.modal-leave-active {
  opacity: 0;
}

.modal-enter .modal-container,
.modal-leave-active .modal-container {
  -webkit-transform: scale(1.1);
  transform: scale(1.1);
}

.modal-enter-active,
.modal-leave-active {
    transition: opacity .3s ease;
    .animation-content,
    .animation-content {
        transition: transform .3s ease;
    }
}
.modal-enter,
.modal-leave-active {
    opacity: 0;
    .animation-content,
    .animation-content {
        transform: scale(1.05);
    }
}

@media (prefers-color-scheme: dark) {
  .modal-container {
    background-color: rgba(7, 9, 15, var(--tw-bg-opacity))
  }
}
</style>