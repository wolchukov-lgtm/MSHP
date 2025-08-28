<script setup>
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const email = useState('email',(()=>''))
const password = useState('password',(()=>''))
const name = useState('name',(()=>''))
async function login(){
  const user = await $fetch('/api/users/login', {
        method: "post",
        body: {
          name: name.vue,
          email: email.value,
          password: password.value
        }
      })
    if(user){
      authStore.login(user);
      await navigateTo('/cabinet')
    };
  }


</script>

<template>
<body>
    <div class="relative flex size-full min-h-screen flex-col bg-[#1f1f1f] group/design-root overflow-x-hidden" style='font-family: Newsreader, "Noto Sans", sans-serif;'>
        <div class="layout-container flex h-full grow flex-col">
            <div class="gap-1 px-6 flex flex-1 justify-center py-5">
            <div class="layout-content-container flex flex-col">
                    <div class="layout-content-container flex flex-col max-w-[1060px]">
                        <h1 class="text-[#ffffff] text-[42px] font-bold my-5">Введите номер телефона и эл почту</h1>
                        <p class="text-[#8b8b8b] text-[20px] font-medium leading-normal my-3">Мы отправим код или позвоним. Отвечать на звонок не нужно. Код может прийти на почту или в СМС
                        </p>
                        <div class="w-full max-w-xs ml-64" method='POST'  @submit.prevent="login">
                            <form class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                                <div class="mb-4">
                                    <label class="block text-gray-700 text-sm font-bold mb-2" for="username">
                                        Имя
                                    </label>
                                    <input class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder=""  v-model="name">
                                </div>
                                <div class="mb-4">
                                    <label class="block text-gray-700 text-sm font-bold mb-2" for="username">
                                        Эл Почта
                                    </label>
                                    <input class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder=""  v-model="email">
                                </div>
                                <div class="mb-6">
                                    <label class="block text-gray-700 text-sm font-bold mb-2" for="password">
                                        Пароль
                                    </label>
                                    <input class="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="******************" v-model="password">
                                <p class="text-red-500 text-xs italic">Ввести пароль обязательно!</p>
                                </div>
                                <div class="flex items-center justify-between">
                                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                                    <span class="truncate">Войти</span>
                                    </button>
                                    <a class="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" href="#">
                                        Забыли пароль?
                                    </a>
                                </div>
                            </form>
                            <p class="text-center text-[#a0a0a0] text-xs">
                                &copy;Все права защищены
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</template>