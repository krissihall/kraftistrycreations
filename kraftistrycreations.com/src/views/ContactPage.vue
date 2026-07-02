<script setup lang="ts">
import { ref, reactive } from 'vue';
import SocialMedia from '@/components/SocialMedia.vue';
import { generateID } from '@/helpers';
import { useReCaptcha } from 'vue-recaptcha-v3';
import emailjs from '@emailjs/browser';

const { executeRecaptcha, recaptchaLoaded } = useReCaptcha();

const subjectOptions = ref([
  'Price Inquiry',
  'Inventory Inquiry',
  'Commission Request',
  'Website Question',
  'Report Bug',
]);

const formData = reactive({
  name: '',
  email: '',
  subject: '',
  phone: '',
  message: '',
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

const resetForm = () => {
  formData.name = '';
  formData.email = '';
  formData.phone = '';
  formData.subject = '';
  formData.message = '';
}

const statusMessage = ref('');
const isSending = ref(false);

const sendEmail = async () => {
  isSending.value = true;
  statusMessage.value = 'Sending...';

  // Replace these with your actual EmailJS dashboard credentials
  const serviceID = 'YOUR_SERVICE_ID';
  const templateID = 'YOUR_TEMPLATE_ID';
  const publicKey = 'YOUR_PUBLIC_KEY';

  try {
    await emailjs.send(serviceID, templateID, formData as any, publicKey);
    statusMessage.value = 'Email sent successfully!';
    resetForm();
  } catch (error) {
    statusMessage.value = 'Failed to send email. Please try again.';
    console.error('Error:', error);
  } finally {
    isSending.value = false;
  }
};
</script>

<template>
  <v-parallax src="/images/jewelry-sets.png" height="350" />
  <div class="contact-container container-fluid mt-4 mb-4">
    <h1>Contact</h1>
    <div class="contact-form pb-4">
      <form @submit.prevent="submitForm">
        <v-row>
          <v-col>
            <v-text-field v-model="formData.name" :id="`name-${generateID()}`" name="name" label="Name" />
          </v-col>
          <v-col>
            <v-text-field v-model="formData.email" :id="`email-${generateID()}`" name="email" label="Email" />
          </v-col>
        </v-row>
        <v-row>
          <v-col>
            <v-text-field v-model="formData.phone" :id="`phone-${generateID()}`" name="phone" label="Phone" hint="Optional" />
          </v-col>
          <v-col>
            <v-select
              v-model="formData.subject"
              :id="`subject-${generateID()}`"
              name="subject"
              label="Subject"
              :items="subjectOptions"
            />
          </v-col>
        </v-row>
        <v-row>
          <v-col>
            <v-textarea v-model="formData.message" :id="`message-${generateID()}`" name="message" label="Message" auto-grow />
          </v-col>
        </v-row>
        <v-row class="justify-space-between">
          <v-col></v-col>
          <v-col cols="auto" class="form-buttons">
            <v-btn :disabled="isSubmitting" @click="submitForm()">
              Submit
            </v-btn>
            <v-btn variant="outlined" @click="resetForm()">
              Clear
            </v-btn>
          </v-col>
        </v-row>
      </form>
    </div>
  </div>

  <SocialMedia />
  <v-parallax src="/images/resin.png" height="350" />
</template>

<style scoped lang="scss">
@use "@/assets/scss/includes/variables" as v;
@use "@/assets/scss/includes/functions" as f;

.contact-container {
  background: v.$content-bg;
  padding-top: f.rem-calc(20);
}

.form-buttons {
  .v-btn {
    margin-left: f.rem-calc(12);
  }
}
</style>
