<script setup>
import Message from '../components/Message.vue';
</script>

<template>
  <div class="container">
    <h1>Message Component Demo</h1>

    <Message title="Primary message" type="primary">
      This is a primary message.
    </Message>

    <Message title="Information" type="info">
      This is an information message.
    </Message>

    <Message title="Success" type="success">
      Everything worked successfully!
    </Message>

    <Message title="Warning" type="warning">
      Be careful!
    </Message>

    <Message title="Danger" type="danger">
      Something went wrong.
    </Message>

    <Message>
      Message without a title.
    </Message>
  </div>
</template>
