<style src="./App.style.css"></style>
<script src="./App.script.js"></script>

<template>
  <div class="app-container">
    <div class="input-row">
      <input class="note-input" type="text" :value="textInput" @input="event => textInput = event.target.value" />
      <button class="submit-btn" @click="submit" title="Add note">
        <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="9" stroke="#4CAF50" stroke-width="2" />
          <path d="M10 5v10M5 10h10" stroke="#4CAF50" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>
    </div>
    <ul class="notes-list">
      <Note v-for="(note) in notes" :key="note.id" :note="note" @delete-note="deleteNote" @edit-note="editNote"
        @toggle-complete="toggleComplete" />
    </ul>
  </div>
</template>