<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useReCaptcha } from 'vue-recaptcha-v3';

const { executeRecaptcha, recaptchaLoaded } = useReCaptcha();

const formData = reactive({
  email: '',
  message: ''
});
const isSubmitting = ref(false);

const submitForm = async () => {
  isSubmitting.value = true;
  
  try {
    // Wait for the reCAPTCHA script to load
    await recaptchaLoaded();

    // Execute the challenge and retrieve the token
    const token = await executeRecaptcha('submit_form');

    // Send the token and form data to your backend for verification
    const response = await fetch('/api/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        captchaToken: token // <--- Verifiable Token
      })
    });

    if (response.ok) {
      alert('Form submitted successfully!');
    }
  } catch (error) {
    console.error('Submission failed', error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>


<template>
  <form @submit.prevent="submitForm">
    <v-text-field v-model="formData.email" type="email" placeholder="Email" required />
    <v-textarea v-model="formData.message" placeholder="Message" required></v-textarea>
    <v-btn type="submit" :disabled="isSubmitting">Submit</v-btn>
  </form>
</template>
