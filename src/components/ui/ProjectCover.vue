<template>
  <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" :aria-label="alt" class="h-full w-full">
    <defs>
      <linearGradient :id="`${uid}-gold`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f7dd8b" /><stop offset="55%" stop-color="#e8b923" /><stop offset="100%" stop-color="#c9971c" />
      </linearGradient>
      <linearGradient :id="`${uid}-gold-soft`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e8b923" stop-opacity="0.55" /><stop offset="100%" stop-color="#e8b923" stop-opacity="0" />
      </linearGradient>
      <linearGradient :id="`${uid}-ink`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1f2024" /><stop offset="55%" stop-color="#101113" /><stop offset="100%" stop-color="#17150f" />
      </linearGradient>
      <linearGradient :id="`${uid}-paper`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fbf8f1" /><stop offset="100%" stop-color="#ece6d8" />
      </linearGradient>
      <linearGradient :id="`${uid}-screen`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2a2b31" /><stop offset="100%" stop-color="#121317" />
      </linearGradient>
      <radialGradient :id="`${uid}-glow`" cx="50%" cy="45%" r="50%">
        <stop offset="0%" stop-color="#e8b923" stop-opacity="0.42" /><stop offset="100%" stop-color="#e8b923" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-shadow`" x="-10%" y="-10%" width="130%" height="160%">
        <feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#000000" flood-opacity="0.28" />
      </filter>
      <filter :id="`${uid}-shadow-soft`" x="-10%" y="-10%" width="130%" height="150%">
        <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#000000" flood-opacity="0.2" />
      </filter>
    </defs>

    <g v-if="variant === 'dashboard'">
      <rect width="800" height="520" :fill="`url(#${uid}-ink)`" />
      <circle cx="620" cy="120" r="240" :fill="`url(#${uid}-glow)`" />
      <ellipse cx="420" cy="432" rx="270" ry="40" fill="#000" fill-opacity="0.28" />
      <g :filter="`url(#${uid}-shadow)`">
        <g transform="translate(400 300) skewY(-12) skewX(35) scale(1 0.86) translate(-250 -150)">
          <rect x="90" y="90" width="430" height="270" rx="22" fill="#17181c" />
        </g>
        <g transform="translate(400 260) skewY(-12) skewX(35) scale(1 0.86) translate(-250 -150)">
          <rect x="90" y="70" width="430" height="270" rx="22" fill="#23252a" stroke="#ffffff" stroke-opacity="0.1" />
          <rect x="110" y="90" width="390" height="230" rx="14" :fill="`url(#${uid}-screen)`" />
          <rect x="126" y="106" width="72" height="198" rx="10" fill="#ffffff" fill-opacity="0.04" />
          <rect x="138" y="120" width="20" height="20" rx="6" :fill="`url(#${uid}-gold)`" />
          <rect x="164" y="126" width="22" height="6" rx="3" fill="#ffffff" fill-opacity="0.22" />
          <rect x="138" y="156" width="48" height="10" rx="5" fill="#e8b923" fill-opacity="0.18" />
          <rect x="138" y="176" width="40" height="6" rx="3" fill="#ffffff" fill-opacity="0.12" />
          <rect x="138" y="192" width="44" height="6" rx="3" fill="#ffffff" fill-opacity="0.1" />
          <rect x="138" y="208" width="36" height="6" rx="3" fill="#ffffff" fill-opacity="0.1" />
          <rect x="214" y="108" width="86" height="52" rx="10" fill="#ffffff" fill-opacity="0.045" stroke="#ffffff" stroke-opacity="0.07" />
          <rect x="308" y="108" width="86" height="52" rx="10" fill="#ffffff" fill-opacity="0.045" stroke="#ffffff" stroke-opacity="0.07" />
          <rect x="402" y="108" width="86" height="52" rx="10" fill="#ffffff" fill-opacity="0.045" stroke="#ffffff" stroke-opacity="0.07" />
          <rect x="224" y="120" width="28" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.2" />
          <rect x="224" y="132" width="44" height="10" rx="4" fill="#e8b923" fill-opacity="0.9" />
          <rect x="318" y="120" width="28" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.2" />
          <rect x="318" y="132" width="38" height="10" rx="4" fill="#ffffff" fill-opacity="0.28" />
          <rect x="412" y="120" width="28" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.2" />
          <rect x="412" y="132" width="40" height="10" rx="4" fill="#ffffff" fill-opacity="0.28" />
          <rect x="214" y="172" width="180" height="132" rx="12" fill="#ffffff" fill-opacity="0.035" stroke="#ffffff" stroke-opacity="0.07" />
          <path d="M228 286H380M228 262H380M228 238H380M228 214H380" stroke="#ffffff" stroke-opacity="0.05" />
          <path d="M232 280 L262 254 L286 264 L314 232 L340 244 L372 214 L372 292 L232 292 Z" :fill="`url(#${uid}-gold-soft)`" />
          <path d="M232 280 L262 254 L286 264 L314 232 L340 244 L372 214" fill="none" stroke="#e8b923" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="372" cy="214" r="4" fill="#f7dd8b" />
          <rect x="404" y="172" width="84" height="132" rx="12" fill="#ffffff" fill-opacity="0.035" stroke="#ffffff" stroke-opacity="0.07" />
          <circle cx="446" cy="228" r="24" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="7" />
          <circle cx="446" cy="228" r="24" fill="none" stroke="#e8b923" stroke-width="7" stroke-linecap="round" stroke-dasharray="105 160" transform="rotate(-90 446 228)" />
          <rect x="428" y="268" width="36" height="6" rx="3" fill="#ffffff" fill-opacity="0.14" />
          <rect x="422" y="282" width="48" height="5" rx="2.5" fill="#e8b923" fill-opacity="0.35" />
        </g>
      </g>
      <g :filter="`url(#${uid}-shadow-soft)`" transform="translate(560 118)">
        <g transform="skewY(-12) skewX(35) scale(1 0.86)">
          <rect x="0" y="18" width="120" height="78" rx="14" fill="#141518" />
          <rect x="0" y="0" width="120" height="78" rx="14" fill="#2a2b30" stroke="#e8b923" stroke-opacity="0.35" />
          <rect x="14" y="16" width="42" height="6" rx="3" fill="#ffffff" fill-opacity="0.2" />
          <rect x="14" y="32" width="72" height="10" rx="4" fill="#e8b923" fill-opacity="0.9" />
          <rect x="14" y="54" width="52" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.12" />
        </g>
      </g>
    </g>

    <g v-else-if="variant === 'app'">
      <rect width="800" height="520" :fill="`url(#${uid}-paper)`" />
      <circle cx="610" cy="120" r="240" :fill="`url(#${uid}-glow)`" />
      <ellipse cx="430" cy="442" rx="190" ry="34" fill="#000" fill-opacity="0.12" />
      <g transform="translate(290 70) rotate(-8 120 190)" :filter="`url(#${uid}-shadow-soft)`" opacity="0.72">
        <rect x="10" y="10" width="210" height="390" rx="36" fill="#d8d3c9" />
        <rect x="18" y="18" width="194" height="374" rx="30" fill="#f4f1ea" />
        <rect x="34" y="50" width="162" height="92" rx="18" fill="#0f1012" fill-opacity="0.06" />
        <rect x="34" y="156" width="162" height="52" rx="14" fill="#0f1012" fill-opacity="0.04" />
        <rect x="34" y="220" width="162" height="52" rx="14" fill="#0f1012" fill-opacity="0.04" />
      </g>
      <g transform="translate(390 52) rotate(6 120 200)" :filter="`url(#${uid}-shadow)`">
        <rect x="0" y="0" width="224" height="416" rx="40" fill="#141518" />
        <rect x="5" y="5" width="214" height="406" rx="36" fill="#0e0f12" />
        <rect x="14" y="14" width="196" height="388" rx="30" fill="#fbfaf7" />
        <rect x="92" y="24" width="40" height="5" rx="2.5" fill="#0b0b0c" fill-opacity="0.18" />
        <rect x="28" y="48" width="168" height="136" rx="24" :fill="`url(#${uid}-gold)`" />
        <circle cx="162" cy="82" r="24" fill="#ffffff" fill-opacity="0.28" />
        <circle cx="162" cy="82" r="14" fill="#ffffff" fill-opacity="0.42" />
        <rect x="44" y="74" width="48" height="6" rx="3" fill="#0b0b0c" fill-opacity="0.32" />
        <rect x="44" y="90" width="84" height="12" rx="6" fill="#0b0b0c" fill-opacity="0.48" />
        <rect x="44" y="136" width="74" height="24" rx="12" fill="#0b0b0c" fill-opacity="0.82" />
        <rect x="56" y="145" width="50" height="6" rx="3" fill="#f7dd8b" />
        <rect x="28" y="200" width="168" height="64" rx="18" fill="#ffffff" stroke="#0b0b0c" stroke-opacity="0.07" />
        <circle cx="54" cy="232" r="13" fill="#e8b923" fill-opacity="0.2" />
        <circle cx="54" cy="232" r="5" fill="#e8b923" />
        <rect x="76" y="220" width="66" height="7" rx="3.5" fill="#0b0b0c" fill-opacity="0.18" />
        <rect x="76" y="236" width="92" height="6" rx="3" fill="#0b0b0c" fill-opacity="0.08" />
        <rect x="28" y="274" width="168" height="64" rx="18" fill="#ffffff" stroke="#0b0b0c" stroke-opacity="0.07" />
        <circle cx="54" cy="306" r="13" fill="#0b0b0c" fill-opacity="0.07" />
        <circle cx="54" cy="306" r="5" fill="#c9a227" fill-opacity="0.8" />
        <rect x="76" y="294" width="56" height="7" rx="3.5" fill="#0b0b0c" fill-opacity="0.18" />
        <rect x="76" y="310" width="78" height="6" rx="3" fill="#0b0b0c" fill-opacity="0.08" />
        <rect x="28" y="352" width="168" height="34" rx="17" fill="#f2eee6" />
        <circle cx="66" cy="369" r="4" fill="#0b0b0c" fill-opacity="0.25" />
        <circle cx="112" cy="369" r="4" fill="#e8b923" />
        <circle cx="158" cy="369" r="4" fill="#0b0b0c" fill-opacity="0.15" />
      </g>
      <g :filter="`url(#${uid}-shadow-soft)`" transform="translate(590 260)">
        <rect x="0" y="0" width="132" height="72" rx="18" fill="#ffffff" fill-opacity="0.82" stroke="#ffffff" />
        <circle cx="34" cy="36" r="18" fill="none" stroke="#0b0b0c" stroke-opacity="0.08" stroke-width="6" />
        <circle cx="34" cy="36" r="18" fill="none" stroke="#c9971c" stroke-width="6" stroke-linecap="round" stroke-dasharray="80 120" transform="rotate(-90 34 36)" />
        <rect x="64" y="22" width="48" height="7" rx="3.5" fill="#0b0b0c" fill-opacity="0.18" />
        <rect x="64" y="38" width="34" height="6" rx="3" fill="#0b0b0c" fill-opacity="0.08" />
      </g>
    </g>

    <g v-else-if="variant === 'web'">
      <rect width="800" height="520" :fill="`url(#${uid}-paper)`" />
      <circle cx="170" cy="100" r="220" :fill="`url(#${uid}-glow)`" />
      <ellipse cx="420" cy="444" rx="260" ry="36" fill="#000" fill-opacity="0.11" />
      <g :filter="`url(#${uid}-shadow)`">
        <g transform="translate(130 118) skewY(-6) skewX(10)">
          <rect x="18" y="18" width="560" height="320" rx="24" fill="#d8d4ca" />
        </g>
        <g transform="translate(110 92) skewY(-6) skewX(10)">
          <rect x="0" y="0" width="560" height="330" rx="24" fill="#ffffff" stroke="#0b0b0c" stroke-opacity="0.1" />
          <path d="M0 42H560" stroke="#0b0b0c" stroke-opacity="0.08" />
          <circle cx="28" cy="22" r="4.5" fill="#0b0b0c" fill-opacity="0.16" />
          <circle cx="44" cy="22" r="4.5" fill="#0b0b0c" fill-opacity="0.1" />
          <circle cx="60" cy="22" r="4.5" fill="#e8b923" fill-opacity="0.75" />
          <rect x="220" y="14" width="140" height="16" rx="8" fill="#0b0b0c" fill-opacity="0.05" />
          <rect x="34" y="72" width="62" height="16" rx="8" fill="#e8b923" fill-opacity="0.2" />
          <rect x="34" y="104" width="210" height="20" rx="6" fill="#0b0b0c" fill-opacity="0.78" />
          <rect x="34" y="132" width="160" height="20" rx="6" fill="#0b0b0c" fill-opacity="0.16" />
          <rect x="34" y="172" width="196" height="7" rx="3.5" fill="#0b0b0c" fill-opacity="0.1" />
          <rect x="34" y="186" width="168" height="7" rx="3.5" fill="#0b0b0c" fill-opacity="0.07" />
          <rect x="34" y="214" width="108" height="34" rx="17" :fill="`url(#${uid}-gold)`" />
          <rect x="52" y="228" width="62" height="7" rx="3.5" fill="#0b0b0c" fill-opacity="0.45" />
          <rect x="152" y="214" width="96" height="34" rx="17" fill="none" stroke="#0b0b0c" stroke-opacity="0.14" />
          <rect x="286" y="72" width="240" height="224" rx="20" fill="#141518" />
          <circle cx="406" cy="178" r="62" :fill="`url(#${uid}-gold)`" fill-opacity="0.95" />
          <circle cx="406" cy="178" r="86" fill="none" stroke="#f7dd8b" stroke-opacity="0.2" stroke-dasharray="2 8" />
          <circle cx="438" cy="150" r="16" fill="#ffffff" fill-opacity="0.28" />
          <rect x="304" y="96" width="52" height="8" rx="4" fill="#ffffff" fill-opacity="0.55" />
          <rect x="304" y="112" width="92" height="6" rx="3" fill="#ffffff" fill-opacity="0.2" />
          <rect x="304" y="258" width="78" height="20" rx="10" fill="#ffffff" fill-opacity="0.1" />
        </g>
      </g>
    </g>

    <g v-else-if="variant === 'automation'">
      <rect width="800" height="520" :fill="`url(#${uid}-ink)`" />
      <circle cx="640" cy="120" r="230" :fill="`url(#${uid}-glow)`" />
      <ellipse cx="420" cy="438" rx="250" ry="38" fill="#000" fill-opacity="0.24" />
      <g stroke="#e8b923" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="4 8" fill="none">
        <path d="M300 210 C 360 210, 360 160, 430 160" />
        <path d="M500 190 C 540 220, 540 260, 520 300" />
        <path d="M260 280 C 300 320, 340 340, 400 340" />
      </g>
      <g :filter="`url(#${uid}-shadow-soft)`">
        <g transform="translate(180 190) skewY(-12) skewX(35) scale(1 0.86)">
          <rect x="0" y="24" width="150" height="96" rx="16" fill="#121316" />
          <rect x="0" y="0" width="150" height="96" rx="16" fill="#23252a" stroke="#ffffff" stroke-opacity="0.1" />
          <rect x="16" y="18" width="34" height="34" rx="10" :fill="`url(#${uid}-gold)`" />
          <rect x="60" y="22" width="56" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.22" />
          <rect x="60" y="36" width="40" height="6" rx="3" fill="#ffffff" fill-opacity="0.1" />
          <rect x="16" y="68" width="96" height="6" rx="3" fill="#ffffff" fill-opacity="0.08" />
        </g>
      </g>
      <g :filter="`url(#${uid}-shadow-soft)`">
        <g transform="translate(430 120) skewY(-12) skewX(35) scale(1 0.86)">
          <rect x="0" y="22" width="140" height="90" rx="16" fill="#121316" />
          <rect x="0" y="0" width="140" height="90" rx="16" fill="#2a2c32" stroke="#ffffff" stroke-opacity="0.1" />
          <rect x="16" y="18" width="30" height="30" rx="9" fill="#ffffff" fill-opacity="0.1" />
          <circle cx="31" cy="33" r="5" fill="#e8b923" />
          <rect x="56" y="22" width="52" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.22" />
          <rect x="56" y="36" width="34" height="6" rx="3" fill="#ffffff" fill-opacity="0.1" />
          <rect x="16" y="62" width="84" height="6" rx="3" fill="#ffffff" fill-opacity="0.08" />
        </g>
      </g>
      <g :filter="`url(#${uid}-shadow)`" transform="translate(430 290)">
        <circle r="54" fill="#1a1b20" stroke="#e8b923" stroke-opacity="0.45" />
        <circle r="36" fill="none" stroke="#f7dd8b" stroke-opacity="0.35" stroke-dasharray="3 7" />
        <circle r="10" :fill="`url(#${uid}-gold)`" />
        <circle r="72" fill="none" stroke="#ffffff" stroke-opacity="0.06" />
      </g>
      <g :filter="`url(#${uid}-shadow-soft)`">
        <g transform="translate(500 330) skewY(-12) skewX(35) scale(1 0.86)">
          <rect x="0" y="22" width="136" height="90" rx="16" fill="#9f7412" />
          <rect x="0" y="0" width="136" height="90" rx="16" :fill="`url(#${uid}-gold)`" stroke="#fff4bf" stroke-opacity="0.35" />
          <circle cx="30" cy="34" r="14" fill="#0b0b0c" fill-opacity="0.78" />
          <path d="M24 34 L29 39 L37 29" fill="none" stroke="#f7dd8b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="54" y="24" width="52" height="7" rx="3.5" fill="#0b0b0c" fill-opacity="0.45" />
          <rect x="54" y="38" width="34" height="6" rx="3" fill="#0b0b0c" fill-opacity="0.25" />
          <rect x="16" y="64" width="84" height="6" rx="3" fill="#0b0b0c" fill-opacity="0.16" />
        </g>
      </g>
      <g :filter="`url(#${uid}-shadow-soft)`">
        <g transform="translate(300 360) skewY(-12) skewX(35) scale(1 0.86)">
          <rect x="0" y="16" width="72" height="58" rx="12" fill="#121316" />
          <rect x="0" y="0" width="72" height="58" rx="12" fill="#2a2b30" stroke="#ffffff" stroke-opacity="0.1" />
          <rect x="14" y="16" width="24" height="6" rx="3" fill="#ffffff" fill-opacity="0.16" />
          <rect x="14" y="30" width="44" height="10" rx="4" fill="#e8b923" fill-opacity="0.35" />
        </g>
      </g>
    </g>

    <g v-else>
      <rect width="800" height="520" :fill="`url(#${uid}-ink)`" />
      <circle cx="640" cy="80" r="240" :fill="`url(#${uid}-glow)`" />
    </g>
  </svg>
</template>

<script setup>
import { useId } from 'vue'

defineProps({
  variant: { type: String, default: 'web' },
  alt: { type: String, default: 'Ilustración del proyecto' },
})

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
</script>
