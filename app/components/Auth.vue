<template>
    <div>
        <form @submit.prevent="handleLogin">
            <div>
                <h2>Inicio de Sesión</h2>
                <p>Inicio de sesión</p>
            </div>
            <div>
                <label for="usernameInput">Username</label>
                <input type="text" id="usernameInput" v-model="email" />
            </div>
            <div>
                <label for="passwordInput">Password</label>
                <input type="password" id="passwordInput" v-model="password" />
            </div>
            <div>
                <input
                    type="submit"
                    :value="loading ? 'Loading' : 'Iniciar Sesión'"
                    :disabled="loading"
                />
            </div>
        </form>
    </div>
</template>

<script setup>
const supabase = useSupabaseClient();
const loading = ref(false);
const email = ref("");
const password = ref("");

const handleLogin = async () => {
    try {
        loading.value = true;
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email.value,
            password: password.value,
        });
        if (error) throw error;
        alert("Inicio de sesion exitoso.");
    } catch (error) {
        alert(error.error_description || error.message);
    } finally {
        loading.value = false;
    }
};

const logOutUser = async () => {
    try {
        const { error } = await supabase.auth.signOut();
    } catch (error) {
        if (error) throw error;
    }
};
</script>
