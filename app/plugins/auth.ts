export default defineNuxtPlugin(() => {
  const user = useSupabaseUser();
  const router = useRouter();

  watch(user, (newUser, oldUser) => {
    const currentPath = router.currentRoute.value.path;

    if (!oldUser && newUser && currentPath === "/login") {
      navigateTo("/dashboard");
    }

    if (oldUser && !newUser && currentPath === "/dashboard") {
      navigateTo("/login");
    }
  });
});
