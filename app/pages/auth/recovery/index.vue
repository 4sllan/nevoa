<script setup>
import {useAuth} from "~/composables/useAuth.ts";

definePageMeta({
  layout: 'web'
})

const form = ref({})
const hideField = ref([false, false])


const router = useRouter()
const {sendEmail} = useAuth()
const {$toast} = useNuxtApp()

const submit = (value, {resetForm, setErrors}) => {

  sendEmail(value['e-mail'])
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
            <web-card>
              <template #default>
                <v-card-title>Esqueci minha senha</v-card-title>
                <v-card-text>
                  Informe o e-mail cadastrado e enviaremos um código para recuperação da sua senha.
                </v-card-text>
                <div class="relative p-4">
                  <Form @submit="submit" class="theme__form">
                    <Field
                        v-model="form.email"
                        name="e-mail"
                        rules="required|email"
                        v-slot="{ field, errors }"
                        as="div"
                    >
                      <label>Email</label>
                      <v-text-field
                          placeholder="Digite seu e-mail"
                          density="compact"
                          variant="outlined"
                          v-bind="field"
                          :error-messages="errors[0]"
                      />
                    </Field>
                    <v-btn block color="#7100BC" type="submit">
                      <span class="normal-case font-semibold">Enviar e-mail de recuperação</span>
                    </v-btn>
                  </Form>
                </div>
              </template>
            </web-card>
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