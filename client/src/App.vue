<script setup>
	import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
	<nav>
		<div>
			<h1>BLOG TITLE</h1>
		</div>
		<div class="navlinks">
			<router-link to="/">Home</router-link>
			<router-link to="/about">About</router-link>
		</div>
	</nav>
	<main>
		<router-view />
	</main>
</template>

<style>
@import './assets/variables.css';

:root {
	background-color: var(--brown);
	color: var(--white);
	font-family: "Roboto", sans-serif;
}

h1 {
	font-family: "Asimovian", sans-serif;
	font-size: 50px;
	color: var(--orange);
}

nav {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-left: 15%;
	margin-right: 15%;
}

.navlinks a {
	margin-left: 15px;
	font-size: 24px;
}

a {
	color: var(--white);
	text-decoration: none;
}

main {
	margin-left: 15%;
	margin-right: 15%;
}
</style>
