export default defineNuxtRouteMiddleware((to) => {
  const user = useSupabaseUser();

  if (user.value && to.path === "/login") return navigateTo("/dashboard");

  if (!user.value && to.path === "/dashboard") return navigateTo("/login");
});
