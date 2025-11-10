<template>
  <div class="app-container">
    <section v-if="showIntro" class="intro-screen">
      <div class="intro-content">
        <h1 class="intro-text">Welcome to My Portfolio</h1>
        <div class="love">
          <img src="assets/image/love1.svg" alt="" />
          <img src="assets/image/love2.svg" alt="" />
          <img src="assets/image/love3.svg" alt="" />
        </div>
      </div>
    </section>
    <div class="navbar">
      <NuxtLink to="/" class="nav-link">Home</NuxtLink>
      <a href="#language" class="nav-link">Programming Language</a>
      <a href="#portfolio" class="nav-link">Portfolio</a>
      <a href="#contact" class="nav-link">Contact</a>
    </div>

    <!-- Home -->
    <section class="home-section fade-section">
      <div class="left-side fade-item">
        <!-- <img src="assets/image/profil.jpg" alt="profile" class="profile-pic" /> -->
      </div>

      <div class="right-side">
        <h1 class="myname fade-item">Hello I'm <br /> Sauka Gana Dzikri</h1>
        <p class="description fade-item">
          A passionate developer specializing in web and mobile applications.<br />
          I love creating beautiful and functional user experiences.
        </p>
        <div class="social-icons fade-item">
          <a href="#"><img src="assets/image/ig.svg" alt="Instagram" /></a>
          <a href="#"><img src="assets/image/fb.svg" alt="Facebook" /></a>
          <a href="#"><img src="assets/image/github.svg" alt="GitHub" /></a>
        </div>
        <div class="buttons fade-item">
          <a href="#contact" class="btn">Contact me</a>
          <a href="#portfolio" class="btn secondary">See Portfolio</a>
        </div>
      </div>
    </section>

    <!-- Language Section -->
    <section id="language" class="language-section fade-section">
      <h2 class="section-title fade-item">Programming Languages</h2>
      <div class="language-grid">
        <div class="language-card fade-item">
          <img src="assets/image/js.svg" alt="JavaScript" />
          <h3>JavaScript</h3>
          <p>Frontend & backend development.</p>
        </div>
        <div class="language-card fade-item">
          <img src="assets/image/php.svg" alt="PHP" />
          <h3>PHP</h3>
          <p>Web backend, server-side scripting.</p>
        </div>
        <div class="language-card fade-item">
          <img src="assets/image/sql.svg" alt="SQL" />
          <h3>SQL</h3>
          <p>Database design & management.</p>
        </div>
      </div>
    </section>
    <!-- Portfolio Section -->
    <section id="portfolio" class="portfolio-section fade-section">
      <h2 class="section-title fade-item">My Portfolio</h2>
      <div class="portfolio-grid">
        <div class="portfolio-card fade-item">
          <!-- <img src="assets/image/portfolio1.png" alt="Project 1" /> -->
          <h3>Project 1</h3>
          <p>A web application for managing tasks.</p>
        </div>
        <div class="portfolio-card fade-item">
          <!-- <img src="assets/image/portfolio2.png" alt="Project 2" /> -->
          <h3>Project 2</h3>
          <p>A mobile app for tracking fitness activities.</p>
        </div>
        <div class="portfolio-card fade-item">
          <!-- <img src="assets/image/portfolio3.png" alt="Project 3" /> -->
          <h3>Project 3</h3> 
          <p>An e-commerce website for online shopping.</p>
        </div>
      </div>
    </section>

    <section>
      <div class="tupai fade-item">
        <img src="assets/image/tupai_pixel.svg" alt="tupai" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const showIntro = ref(true);

onMounted(() => {
  // intro hilang setelah 5 detik
  setTimeout(() => {
    showIntro.value = false;
  }, 5000);

  const fadeSections = document.querySelectorAll(".fade-section");
  const fadeItems = document.querySelectorAll(".fade-item");

  const handleScroll = () => {
    const triggerBottom = window.innerHeight * 0.8;

    fadeSections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;

      if (sectionTop < triggerBottom) {
        section.classList.add("active");
      }
    });

    fadeItems.forEach((item) => {
      const itemTop = item.getBoundingClientRect().top;

      if (itemTop < triggerBottom) {
        item.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
  });
});
</script>