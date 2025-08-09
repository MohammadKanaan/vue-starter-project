<script>
import NumberDisplay from './Components/NumberDisplay.vue'

export default {
    components: { NumberDisplay },
    data() {
        return {
            count: 0,
        }
    },
    computed: {
        shouldDisableButton() {
            return this.count > 3
        }
    },
    watch: {
        count(newVal) {
            if (newVal > 3) console.log('ur done')
        }
    },
    mounted() {
        console.log('Component is now mounted to the DOM')
    },
    beforeCreate() {
        console.log("I'm not here yet")
    },
}
</script>

<template>
    <NumberDisplay :count />
    <h2 v-if="shouldDisableButton">Yeah you're done!</h2>
    <button v-if="!shouldDisableButton" :disabled="shouldDisableButton" @click="count++">+</button>
</template>

<style scoped></style>
