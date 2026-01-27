<script setup>
	import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <h1>You did it!</h1>
  <nav>
	  <router-link to="/">Home</router-link>
	  <router-link to="/about">About</router-link>
  </nav>
  <main>
	  <router-view />
  </main>
</template>

<style scoped></style>
