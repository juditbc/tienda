<template>
  <div>
    <h1>Contact Us</h1>
    <div class="row">
      <div class="col-md-6">
        <h3>Get in Touch</h3>
        <form>
          <div class="mb-3">
            <label for="name" class="form-label">Name</label>
            <input type="text" class="form-control" id="name">
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="email" class="form-control" id="email">
          </div>
          <div class="mb-3">
            <label for="message" class="form-label">Message</label>
            <textarea class="form-control" id="message" rows="5"></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Send Message</button>
        </form>
      </div>
      <div class="col-md-6">
        <h3>Our Location</h3>
        <p>123 Nexcare Street</p>
        <p>Vueville, VUE 12345</p>
        <p><strong>Email:</strong> contact@nexcare.com</p>
        <p><strong>Phone:</strong> (123) 456-7890</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script needed for this simple contact page
</script>