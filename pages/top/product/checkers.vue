<script setup>
let {data: user, status} = $fetch('https://6741cce0e4647499008ecf10.mockapi.io/users/1');

// const users = useState("")

async function  getUser(id) {
  const {data: user, status} = await useAsyncData(`user`, () => $fetch(`https://6741cce0e4647499008ecf10.mockapi.io/users/${id}`, {
      method: 'GET'
  }));
}

let users = await getUser(1)
</script>

<template>
<div class="gap-1 px-6 flex flex-1 justify-center py-5 bg-[#1f1f1f]">
    <div class="layout-content-container flex flex-col max-w-[720px] flex-1">
      <div class="flex flex-wrap gap-2 p-4">
        <NuxtLink :to="'../board'"><a class="text-[#ffffff] text-base font-medium leading-normal" href="#">Настольные игры</a></NuxtLink>
        <span class="text-[#ffffff] text-base font-medium leading-normal">/</span>
        <a class="text-[#ffffff] text-base font-medium leading-normal" href="#">Топ товары</a>
        <span class="text-[#ffffff] text-base font-medium leading-normal">/</span>
        <span class="text-[#ffffff] text-base font-medium leading-normal">Шашки</span>
      </div>
      <div class="flex flex-wrap justify-between gap-3 p-4">
        <div class="flex min-w-72 flex-col gap-3">
          <p class="text-[#ffffff] tracking-light text-[32px] font-bold leading-tight">Шашки</p>
          <div class="flex flex-wrap flex-row gap-3 p-4">
            <p class="text-[#ffffff] text-sm font-normal leading-normal">450₽</p>
            <p class="text-[#ffffff] text-sm font-normal leading-normal">★ 4</p>
            <p class="text-[#ffffff] text-sm font-normal leading-normal">♡ <a class="underline decoration-solid">В избранное</a></p>
          </div>
        </div>
      </div>
      <div class="pb-3">
        <div class="flex border-b border-[#dcdfe5] px-4 gap-8">
          <a class="flex flex-col items-center justify-center border-b-[3px] border-b-[#111318] text-[#111318] pb-[13px] pt-4" href="#">
            <p class="text-[#ffffff] text-sm font-bold leading-normal tracking-[0.015em]">Всё о товаре</p>
          </a>
        </div>
      </div>
      <div class="flex flex-row">
        <div class="flex flex-col grid-cols-[repeat(auto-fit,minmax(158px,1fr))] width gap-3 p-4">
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
              style='background-image: url("https://td-sport.ru/upload/iblock/0ae/0krzgm82u9rjo94bb2seusmmb86gyyti.jpg");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
              style='background-image: url("https://tdsportal.ru/upload/iblock/b56/ph7c1s1jpeajulkaqlqzbj79o739gv3x.jpeg");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl saturate-200"
              style='background-image: url("https://tdsportal.ru/upload/iblock/b56/ph7c1s1jpeajulkaqlqzbj79o739gv3x.jpeg");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl grayscale-100"
              style='background-image: url("https://tdsportal.ru/upload/iblock/b56/ph7c1s1jpeajulkaqlqzbj79o739gv3x.jpeg");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
              style='background-image: url("https://avatars.mds.yandex.net/get-mpic/1597983/img_id7951986358119500425.jpeg/orig");'
            ></div>
          </div>
          
        </div>
        <div
          class="w-138 h-138 bg-center bg-no-repeat aspect-square bg-cover rounded-xl mt-4"
          style='background-image: url("https://td-sport.ru/upload/iblock/0ae/0krzgm82u9rjo94bb2seusmmb86gyyti.jpg");'
        ></div>
      </div>

      <h3 class="text-[#ffffff] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">О товаре</h3>
      <div class="p-4 grid grid-cols-2">
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Бренд</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">WoodGames</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Состав набора</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Нарды, шахматы, шашки</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Исполнение</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Резьба</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Количество игроков</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">1-2</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Материал</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Дерево, пластик</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Артикул Маркета</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">3814836143684</p>
        </div>
      </div>
    </div>
    
    <div class="layout-content-container flex flex-col w-[450px]">
      <h3 class="text-[#ffffff] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Цвет</h3>
      <div class="flex flex-wrap gap-5 p-4">
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(255, 255, 255);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(138, 83, 0);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
      </div>
      <div class="flex flex-row">
        <h1 class="text-[#ffffff] text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">450₽</h1>
        <h3 class="text-[#ffffff] text-lg leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 line-through">950₽</h3>
        <h3 class="text-[#ffffff] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 ml-8">Оплата:</h3>
        <h3 class="text-[#ffffff] text-lg leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 ml-8">Карта, онлайн, первод и наличка.</h3>
      </div>
      <div class="flex px-4 py-3 justify-start">
        <button
          class="flex min-w-[100px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-[#3571e9] text-white text-sm font-bold leading-normal tracking-[0.015em]"
        >
          <span class="truncate">Добавить в корзину</span>
        </button>
      </div>

      <h3 class="text-[#ffffff] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Описание</h3>
      <p class="text-[#ffffff] text-base font-normal leading-normal pb-3 pt-1 px-4">
        Нарды, шахматы, шашки «Ивановские 3в1» выделяются своей фигурной основой и резьбой. Для придания эффекта благородной старины данная серия нард обрабатывается декоративной патиной. 
        Эти нарды изготовлены из массива бука. Лицевая сторона украшена обильной резьбой. В комплект входят фишки и зары.
        Данная линейка нард создается по самой передовой технологии. Не отказывайте себе в удовольствии приобрести нарды от настоящих мастеров!
        Размер: 59*30 см в сложенном виде.
      </p>
    </div>
  </div>
</template>