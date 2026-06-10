<script setup>
import AppButton from '@/components/icons/AppButton.vue';
import { RouterLink } from 'vue-router';

function goToAH() {
  window.location.href = 'https://acceleratehabits.be';
}
</script>

<template>
  <footer>
    <svg class="logo" viewBox="0 0 1564.01 240.31">
      <path
        d="M287.66,1.13c-20.43-6.57-47.14,16.07-68.32,54.28-1.06-28.61-9.7-49.3-25.17-54.28-18.93-6.09-43.25,12.9-63.56,46.11-1.81-23.33-9.59-40.02-23-44.82C79.89-7.49,38.57,37.19,15.32,102.21-7.93,167.23-4.31,227.97,23.42,237.89c25.09,8.51,50.86-31.14,77.29-118.93-.33,1.26-.65,2.52-.97,3.78-5.88,23.6-8.21,45.9-7.21,64.6.71,13.38,3.13,24.92,7.17,33.78,4.22,9.25,10.21,15.59,17.89,18.06,20.43,6.57,47.14-16.07,68.31-54.27,1.06,28.6,9.7,49.3,25.17,54.28,28.03,9.01,67.89-36.96,89.04-102.7,21.15-65.74,15.57-126.34-12.46-135.35ZM94.63,184.11h-.17c.06-.1.12-.2.17-.3,0,.1,0,.2,0,.3ZM214.5,106.69c-3.78,2.43-7.27,5.25-10.43,8.41-5.91,5.91-10.63,12.99-13.8,20.86h0c-2.89,7.19-4.48,15.04-4.48,23.27,0-33.23-25.97-60.4-58.72-62.31-1.22-.07-2.45-.11-3.7-.11,1.26,0,2.5-.04,3.74-.11,15.75-.93,29.92-7.69,40.4-18.17,11.3-11.3,18.28-26.9,18.28-44.14,0,17.24,6.98,32.84,18.28,44.14.92.92,1.88,1.82,2.86,2.68,3.26,2.88,6.82,5.42,10.62,7.57,9.05,5.12,19.51,8.03,30.65,8.03-12.42,0-23.99,3.63-33.71,9.87Z"
        fill="var(--neutral-300)"
      />
      <text class="text" transform="translate(403.33 182.3)">
        <tspan x="0" y="0" fill="var(--neutral-300)">ImmoHabits</tspan>
      </text>
    </svg>
    <div class="wrapper">
      <div class="text">
        <h4>ImmoHabits is een product van AccelerateHabits.</h4>
        <p>
          Bij Accelerate Habits geloven we dat slimme gewoontes de sleutel zijn tot efficiëntie. Met
          behulp van AI versnellen en vereenvoudigen we repetitieve taken, zodat jij meer tijd kunt
          besteden aan wat echt waarde toevoegt.
        </p>
        <p>
          We transformeren tijdrovende routines in slimme, geautomatiseerde workflows, van vastgoed
          tot mobiliteit en daarbuiten.
        </p>
        <AppButton button="Bezoek onze website" @click="goToAH" theme="accent" />
      </div>

      <div>
        <h4>Snelle links</h4>
        <RouterLink :to="{ name: 'product' }">Product</RouterLink>
        <RouterLink :to="{ name: 'prices' }">Prijzen</RouterLink>
        <RouterLink :to="{ name: 'about' }">Over ons</RouterLink>
        <RouterLink :to="{ name: 'contact' }">Contact</RouterLink>
        <h4>Legaal</h4>
        <RouterLink :to="{ name: 'privacy' }">Privacy Policy</RouterLink>
        <p>Terms of service</p>
        <RouterLink :to="{ name: 'cookies' }">Cookie Policy</RouterLink>
      </div>

      <div>
        <h4>Sociale media</h4>
        <div class="social-media">
          <img src="/img/facebook.png" alt="Logo van Facebook" />
          <img src="/img/instagram.png" alt="Logo van Instagram" />
          <a href="https://www.linkedin.com/company/immohabits/" target="_blank"
            ><img src="/img/linkedin.png" alt="Logo van LinkedIn"
          /></a>
          <img src="/img/twitter.png" alt="Logo van X" />
        </div>

        <h4>E-mail</h4>
        <a href="mailto:info@immohabits.be">info@immohabits.be</a>

        <h4>Adres</h4>
        <a
          href="https://www.google.com/maps/place/Snapperstraat+27,+3511+Hasselt/@50.9578337,5.2639547,3a,75y,208.51h,67.75t/data=!3m7!1e1!3m5!1sVXDhqEV4CACxWoJalF5rwg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D22.254458085962085%26panoid%3DVXDhqEV4CACxWoJalF5rwg%26yaw%3D208.51253395598198!7i16384!8i8192!4m6!3m5!1s0x47c1236ac6ba468f:0x75345e52215d791b!8m2!3d50.9574662!4d5.2640825!16s%2Fg%2F11c13zj_pn?entry=ttu&g_ep=EgoyMDI2MDMxNS4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
        >
          Snapperstraat 27 <br />
          3511 Hasselt
        </a>

        <h4>BTW</h4>
        <p>BE 1030.473.362</p>
      </div>
    </div>
    <h4 class="copyright">Copyright @ 2026 ImmoHabits / All rights reserved</h4>
  </footer>
</template>

<style scoped>
footer {
  width: 100%;
  background-color: var(--primary-900);
  color: var(--neutral-300);
  padding: 3rem 5rem;
  display: flex;
  flex-wrap: wrap;
  margin-top: 4rem;
}

.logo {
  height: 4.5rem;
  margin-bottom: 2rem;
}

.logo .text {
  align-self: center;
  font:
    1000 11rem var(--secondary-font),
    sans-serif;
}

.wrapper {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 2rem;
  padding-top: 4.5rem;
}

div {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 20%;
}

.text {
  gap: 3rem;
  width: calc(40% - 1.333rem);
  margin-top: 1.5rem;
}

.text h4 {
  color: var(--neutral-300);
  margin-top: 0;
}

h4 {
  color: var(--accent-500);
  margin-top: 1.5rem;
}

a {
  font: var(--body-normal);
  color: var(--neutral-300);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

.social-media {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  width: 80%;
  padding: 0.5rem 0;
}

.social-media img {
  width: 2rem;
  height: auto;
  margin-bottom: 0;
}

.social-media a {
  display: flex;
  align-items: center;
}

.copyright {
  color: var(--neutral-300);
  margin-top: 3rem;
  font-weight: normal;
  width: 100%;
}

@media (max-width: 950px) {
  footer {
    flex-direction: column;
    align-items: center;
    padding: 3rem 2rem;
  }

  .wrapper {
    justify-content: center;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 0;
  }

  div {
    width: 50%;
    align-items: center;
    margin-top: 5rem;
  }

  .logo {
    margin-bottom: 0;
  }

  .text {
    width: 100%;
    margin-top: -5rem;
    text-align: center;
  }

  h4 {
    margin-top: 2.5rem;
  }

  .social-media {
    gap: 2rem;
    justify-content: center;
    margin-top: 0;
  }

  .copyright {
    margin-top: 6rem;
    display: flex;
    justify-content: center;
    text-align: center;
  }
}

@media screen and (max-width: 600px) {
  .logo {
    height: 3rem;
  }
}
</style>
