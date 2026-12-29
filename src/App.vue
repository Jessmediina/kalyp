<template>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <AuroraLine />
  <SiteNavbar />
  <main id="contenido" tabindex="-1" class="relative z-10 outline-none">
    <HeroSection />
    <AboutSection />
    <MissionVisionSection />
    <ServicesSection />
    <ProjectsSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<script setup>
import AuroraLine from './components/ui/AuroraLine.vue'
import SiteNavbar from './components/layout/SiteNavbar.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import MissionVisionSection from './components/sections/MissionVisionSection.vue'
import ServicesSection from './components/sections/ServicesSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
</script>
