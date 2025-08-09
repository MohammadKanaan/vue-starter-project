export default {
    name: 'Note',
    props: {
        note: {
            type: String,
            required: true
        }
    },
    emits: {
        'delete-note': id => true,
        'edit-note': ({ id, text }) => true,
        'toggle-complete': id => true
    },
    data() {
        return {
            editOpen: false,
            editedText: ''
        }
    },
    created() {
        this.editedText = this.note.text
    },
    methods: {
        edit() {
            this.$emit('edit-note', { id: this.note.id, text: this.editedText })
            this.editOpen = !this.editOpen
        }
    }
}
