<script setup>
definePageMeta({
  layout: 'web'
})

const route = useRoute()
const pointList  = ref()

watch(() => route.hash, (newHash) => {
  pointList.value = Number(newHash.replace('#screen-', ''))
})

onMounted(() => {
  pointList.value = Number(route.hash.replace('#screen-', ''));
})



</script>

<template>
  <div>
    <nav>
      <ul id="pointList">
        <li :class="{'active': pointList >= 1}">
          <a href="/app/#screen-1">
            <v-icon icon="mdi-circle-medium"/>
          </a>
        </li>
        <li :class="{'active': pointList >= 2}">
          <a href="/app/#screen-2">
            <v-icon icon="mdi-circle-medium"/>
          </a>
        </li>
        <li :class="{'active': pointList >= 3}">
          <a href="/app/#screen-3">
            <v-icon icon="mdi-circle-medium"/>
          </a>
        </li>
        <li :class="{'active': pointList === 4}">
          <a href="/app/#screen-4">
            <v-icon icon="mdi-circle-medium"/>
          </a>
        </li>
      </ul>
    </nav>
    <section class="screen-1" id="screen-1">
      <div class="theme__screen">
        <div class="wrapper">
          <div class="content">
            <div class="_text">
              <h1>Sua melhor forma de interagir com APIs</h1>
              <p>Transforme a maneira como você trabalha com APIs, com uma documentação clara, prática e
                eficiente.</p>
            </div>
            <v-img src="assets/images/web/index/app.png"/>
          </div>
        </div>
      </div>
    </section>
    <section class="screen-2" id="screen-2">
      <div class="theme__screen">
        <div class="wrapper">
          <h1>O que você pode fazer</h1>
          <div class="content">
            <div class="__animation"/>
            <p>
              Nosso sistema oferece uma experiência completa, facilitando o acesso, a compreensão e a utilização de
              APIs para desenvolvedores de todos os níveis.
            </p>
          </div>
          <v-img src="assets/images/web/index/clientes.png"/>
        </div>
      </div>
    </section>
    <section class="screen-3" id="screen-3">
      <div class="theme__screen">
        <div class="wrapper">
          <h1>O que você pode fazer</h1>
          <div class="content">
            <webCard>
              <template #default>
                <div class="img"/>
                <v-card-title>Aumente a Produtividade</v-card-title>
                <v-card-text>
                  Com documentação clara e exemplos práticos, os desenvolvedores podem começar a usar suas APIs
                  rapidamente, economizando tempo e esforço.
                </v-card-text>
              </template>
            </webCard>
            <webCard>
              <template #default>
                <div class="img"/>
                <v-card-title>Reduza Erros</v-card-title>
                <v-card-text>
                  Documentação bem estruturada ajuda a minimizar erros e mal-entendidos, melhorando a qualidade do
                  código final.
                </v-card-text>
              </template>
            </webCard>
            <webCard>
              <template #default>
                <div class="img"/>
                <v-card-title>Escalabilidade</v-card-title>
                <v-card-text>
                  Nosso sistema é projetado para crescer junto com suas necessidades, suportando desde pequenos
                  projetos até grandes implementações corporativas.
                </v-card-text>
              </template>
            </webCard>
          </div>
        </div>
      </div>
    </section>
    <section class="screen-4" id="screen-4">
      <div class="theme__screen-xl">
        <div class="wrapper">
          <h1>Preços</h1>
          <div class="content">
            <webCard>
              <template #default>
                <v-card-title>Grátis</v-card-title>
                <v-card-text>
                  <p class="text-[16px]">R$ 0</p>
                  <p class="text-[14px]">por usuário/mês</p>
                  <v-btn color="#7100BC" class="my-8">
                    <span class="text-[18px] normal-case">Selecionar</span>
                  </v-btn>
                  <ul class="mt-10">
                    <li>Design de aplicativo central,
                      depuração e colaboração
                    </li>
                    <li>Colaboradores ilimitados par
                      1 projeto
                    </li>
                    <li>End-to-end encryption (E2EE)</li>
                  </ul>
                </v-card-text>
              </template>
            </webCard>
            <webCard>
              <template #default>
                <v-card-title>Individual</v-card-title>
                <v-card-text>
                  <p class="text-[16px]">R$ 500</p>
                  <p class="text-[14px]">por usuário/mês</p>
                  <v-btn color="#7100BC" class="my-8">
                    <span class="text-[18px] normal-case">Selecionar</span>
                  </v-btn>
                  <p class="font-bold text-[12px] mb-4">Tudo que tem no plano grátis, mais:</p>
                  <p class="_li">Convidar uma colaboração quando tiver um ou mais projetos</p>
                </v-card-text>
              </template>
            </webCard>
            <webCard>
              <template #default>
                <v-card-title>Time</v-card-title>
                <v-card-text>
                  <p class="text-[16px]">R$ 700</p>
                  <p class="text-[14px]">por usuário/mês</p>
                  <v-btn color="#7100BC" class="my-8">
                    <span class="text-[18px] normal-case">Selecionar</span>
                  </v-btn>
                  <p class="font-bold text-[12px] mb-4">Tudo que tem no plano individual, mais:</p>
                  <p class="_li">Organizações ilimitadas</p>
                  <ul>
                    <li>Git support nativo</li>
                    <li>RBAC e permissões</li>
                  </ul>
                </v-card-text>
              </template>
            </webCard>
            <webCard>
              <template #default>
                <v-card-title>Empresa</v-card-title>
                <v-card-text>
                  <p class="text-[16px]">R$ Empresa</p>
                  <p class="text-[14px]">por usuário/mês</p>
                  <v-btn color="#7100BC" class="my-8">
                    <span class="text-[18px] normal-case">Fale conosco</span>
                  </v-btn>
                  <p class="font-bold text-[12px] mb-4">Tudo que tem no plano individual, mais:</p>
                  <p class="_li">Enterprise SSO (SAML, OIDC)</p>
                  <ul>
                    <li>Storage control to mandate Cloud, Local or Git</li>
                    <li>Self-hosted API mocking</li>
                    <li>Suporte para a empresa</li>
                    <li>Kong Professional Service</li>
                    <li>Custom payment options</li>
                    <li>Unlimited mock request</li>
                  </ul>
                </v-card-text>
              </template>
            </webCard>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
nav {
  @apply z-50 fixed right-0 mr-4;
  top: 30%;
  transform: translateY(50%);

  #pointList {
    @apply flex flex-col justify-center items-center;

    li {
      @apply text-white;
      font-size: calc(1.2 * 1.5em) !important;
    }

    li.active .v-icon {
      color: #7100BC;
    }
  }

}

.screen-2, .screen-3, .screen-4 {
  h1 {
    @apply text-[38px] text-white font-bold text-center mb-8;

    @screen 2xl {
      @apply mb-16;
    }
  }
}

.screen-1 {
  .content {
    ._text {
      @apply max-w-screen-sm mx-auto text-center;

      h1 {
        @apply text-[42px] text-white font-bold leading-[45px] mb-8;

        @screen sm {
          @apply text-[52px] leading-[55px] mb-4;
        }
      }

      p {
        @apply text-[#CBCBCB] font-light text-[20px];
      }
    }

    .v-img {
      @apply mt-8;
      transform: scale(120%);
      @screen sm {
        transform: none;
      }
    }
  }
}

.screen-1::after {
  @screen xl {
    @apply absolute bottom-0 right-0 bg-cover bg-no-repeat;
    content: "";
    position: absolute;
    width: 37%;
    height: 45%;
    z-index: 1;
    background-image: url("~/assets/images/web/index/ellipse.png");
  }
}

.screen-2 {
  .content {
    @apply mb-8 h-[400px];

    @screen md {
      @apply grid grid-cols-2 gap-8 items-center;
    }


    .__animation {

    }

    p {
      @apply text-white font-light text-[20px] text-center;

      @screen md {
        @apply text-left;
      }
    }
  }
}

.screen-2::before {
  @screen xl {
    @apply absolute top-0 w-full bg-cover bg-no-repeat;
    content: "";
    position: absolute;
    height: 40%;
    z-index: 1;
    background-image: url("~/assets/images/web/index/ellipse-2.png");
  }
}

.screen-3 {
  .content {
    @apply space-y-8;
    @screen lg {
      @apply grid grid-cols-3 gap-8 space-y-0;
    }

    .v-card {
      .img {
        @apply w-full h-[180px];

        @screen 2xl {
          @apply h-[250px];
        }
      }
    }

    .v-card:nth-child(2) {
      @screen md {
        transform: translateY(90px);
      }
    }
  }
}

.screen-3::before {
  @screen xl {
    @apply absolute bottom-0 left-0 bg-cover bg-no-repeat;
    content: "";
    position: absolute;
    width: 37%;
    height: 70%;
    z-index: 1;
    background-image: url("~/assets/images/web/index/ellipse-3.png");
  }
}

.screen-4 {
  .wrapper {
    @apply max-w-screen-xl mx-auto;
  }

  .content {
    @apply space-y-8;

    @screen xl {
      @apply grid grid-cols-4 gap-4 space-y-0;
    }

    .v-card-title {
      @apply text-[22px];
    }

    ._li {
      @apply text-[14px] font-light mb-3;
    }

    ul {
      @apply pl-5;

      li {
        @apply text-[14px] font-light mb-3;
        list-style-image: url("~/assets/images/web/index/icon.png");
      }
    }
  }
}

.screen-4::before {
  @apply absolute bottom-0 w-full bg-cover bg-no-repeat;
  content: "";
  position: absolute;
  height: 70%;
  z-index: 1;
  background-image: url("~/assets/images/web/index/ellipse-4.png");
}
</style>