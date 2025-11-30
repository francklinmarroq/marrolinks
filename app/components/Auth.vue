<template>
  <div>
    <form @submit.prevent="handleLogin">
      <div>
        <h2>Inicio de Sesión</h2>
        <p>Inicio de sesion via magic links</p>
      </div>
      <div>
        <label for="usernameInput">Username</label>
        <input type="text" id="usernameInput" v-model="email" />
      </div>
      <div>
        <input type="submit" :value="loading ? 'Loading' : 'Enviar magic link'" :disabled="loading" />
      </div>
    </form>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();
const loading = ref(false);
const email = ref("");
const handleLogin = async () => {
  try {
    loading.value = true;
    const { error } = await supabase.auth.signInWithOtp({
      email: email.value,
    });
    if (error) throw error;
    alert("Revisa tu email para el enlace de inicio de sesión.");
  } catch (error) {
    alert(error.error_description || error.message);
  } finally {
    loading.value = false;
  }
};
</script>
