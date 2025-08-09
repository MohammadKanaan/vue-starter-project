<template>
    <div>
        <h1>{{ count }}</h1>
    </div>
</template>
<script>
export default {
    name: 'NumberDisplay',
    props: {
        count: {
            type: Number, required: true
        }
    }
}
</script>