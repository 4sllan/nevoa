<script setup>
import {useAuth} from "~/composables/useAuth.ts";

definePageMeta({
  layout: 'web'
})

const form = ref({})
const hideField = ref([false, false])


const router = useRouter()
const route = useRoute()
const {resetPassword} = useAuth()
const {$toast} = useNuxtApp()

const submit = (value, {resetForm, setErrors}) => {

  resetPassword(route.query.oobCode, value['senha'])
      .then(response => {
        Promise.resolve("Success")
            .then(() => {
              $toast.success(
                  "Email enviado com sucesso !",
                  {
                    theme: "colored",
                  }
              );
            })
            .then(() => {
              setTimeout(() => {
                resetForm()
                router.push('/')
              }, 3000)
            })
      })
      .catch(error => {
        $toast.error(
            error,
            {
              theme: "colored",
            }
        );
      })
}

</script>

<template>
  <div class="__screen">
    <section class="screen-1">
      <div class="theme__screen">
        <div class="wrapper">
          <div class="content">
            <webCard>
              <template #default>
                <v-card-title>Resetar minha senha</v-card-title>
                <div class="relative p-4">
                  <Form @submit="submit" class="theme__form">
                    <Field
                        v-model="form.password"
                        name="senha"
                        rules="required|min:8"
                        v-slot="{ field, errors }"
                        as="div"
                    >
                      <label>Senha</label>
                      <v-text-field
                          placeholder="Digite a senha"
                          density="compact"
                          variant="outlined"
                          :type="hideField[0] ? 'text' : 'password'"
                          :append-inner-icon=" hideField[0] ? 'mdi-eye-outline': 'mdi-eye-off-outline' "
                          @click:append-inner="hideField[0] = !hideField[0]"
                          v-bind="field"
                          :error-messages="errors[0]"
                      />
                    </Field>
                    <Field
                        v-model="form.confirmedPassword"
                        name="Confirmar senha"
                        rules="required|min:8|confirmed:@senha"
                        v-slot="{ field, errors }"
                        as="div"
                    >
                      <label>Confirmar Senha</label>
                      <v-text-field
                          placeholder="Digite a senha"
                          density="compact"
                          variant="outlined"
                          :type="hideField[1] ? 'text' : 'password'"
                          :append-inner-icon=" hideField[1] ? 'mdi-eye-outline': 'mdi-eye-off-outline' "
                          @click:append-inner="hideField[1] = !hideField[1]"
                          v-bind="field"
                          :error-messages="errors[0]"
                      />
                    </Field>
                    <v-btn block color="#7100BC" type="submit">
                      <span class="normal-case font-semibold">Resetar senha</span>
                    </v-btn>
                  </Form>
                </div>
              </template>
            </webCard>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.screen-1 {
  .wrapper {
    @apply relative w-full max-w-[400px] z-[2];
    left: 50%;
    top: 50%;
    transform: translate(-50%, 20%);
  }
}

.screen-1::after {
  @apply absolute bottom-0 w-full bg-cover bg-no-repeat;
  content: "";
  position: absolute;
  height: 70%;
  z-index: 1;
  background-image: url("~/assets/images/web/index/ellipse-4.png");
}
</style>