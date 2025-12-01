<template>
    <div>
        <h1>Dashboard</h1>
        <input
            type="button"
            value="Cerrar Sesión"
            @click.prevent="handleLogOut"
        />
    </div>
</template>

<script setup>
const supabase = useSupabaseClient();

const handleLogOut = () => {
    const { error } = supabase.auth.signOut();
};
</script>
