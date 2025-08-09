import Note from './Components/Note/index.vue'

export default {
  components: {
    Note
  },
  data() {
    return {
      textInput: '',
      notes: []
    }
  },
  methods: {
    submit() {
      console.log('hit submit')
      this.notes.push({
        id: Math.random(0, 10000),
        text: this.textInput,
        completed: false
      })
      this.textInput = ''
    },
    deleteNote(id) {
      this.notes = this.notes.filter((note) =>
        note.id !== id
      )
    },
    editNote({ id, text }) {
      console.log('editing', id, text)
      this.notes = this.notes.map((note) => note.id == id && { id, text, })
    },
    toggleComplete(id) {
      this.notes = this.notes.map((note) =>
        note.id === id ? { ...note, completed: !note.completed } : note
      )
    }
  }
}
