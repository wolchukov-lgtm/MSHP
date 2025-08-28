<template>
<div class="gap-1 px-6 flex flex-1 justify-center py-5">
    <div class="layout-content-container flex flex-col max-w-[920px] flex-1">
      <div class="flex flex-wrap gap-2 p-4">
        <NuxtLink :to="'../cloth_boot'"><a class="text-[#636f88] text-base font-medium leading-normal" href="#">Одежда и обувь</a></NuxtLink>
        <span class="text-[#636f88] text-base font-medium leading-normal">/</span>
        <a class="text-[#636f88] text-base font-medium leading-normal" href="#">Топ товары</a>
        <span class="text-[#636f88] text-base font-medium leading-normal">/</span>
        <span class="text-[#111318] text-base font-medium leading-normal">Рубашка мужская</span>
      </div>
      <div class="flex flex-wrap justify-between gap-3 p-4">
        <div class="flex min-w-72 flex-col gap-3">
          <p class="text-[#111318] tracking-light text-[32px] font-bold leading-tight">Рубашка мужская</p>
          <p class="text-[#636f88] text-sm font-normal leading-normal">2459₽</p>
        </div>
      </div>
      <div class="pb-3">
        <div class="flex border-b border-[#dcdfe5] px-4 gap-8">
          <a class="flex flex-col items-center justify-center border-b-[3px] border-b-[#111318] text-[#111318] pb-[13px] pt-4" href="#">
            <p class="text-[#111318] text-sm font-bold leading-normal tracking-[0.015em]">Картинки</p>
          </a>
        </div>
      </div>
      <div class="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
        <div class="flex flex-col gap-3">
          <div
            class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
            style='background-image: url("https://nazya.com/anyimage/ae01.alicdn.com/kf/HTB1hIHhCpOWBuNjy0Fixh4FxVXaZ/High-Street-M-3XL.jpeg");'
          ></div>
        </div>
        <div class="flex flex-col gap-3">
          <div
            class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
            style='background-image: url("https://cdn1.ozone.ru/s3/multimedia-9/6359524125.jpg");'
          ></div>
        </div>
        <div class="flex flex-col gap-3">
          <div
            class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
            style='background-image: url("https://avatars.mds.yandex.net/i?id=3224ea2542065e4af56df3a1e425b07a_l-5350015-images-thumbs&n=13");'
          ></div>
        </div>
        <div class="flex flex-col gap-3">
          <div
            class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
            style='background-image: url("https://img.joomcdn.net/9430f4f05828d8604bfdd91a6a97ee9dfed3eb9a_original.jpeg");'
          ></div>
        </div>
        <div class="flex flex-col gap-3">
          <div
            class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
            style='background-image: url("https://img.joomcdn.net/e343a753e651813c0da5c763c9c5ca2db6d328a2_original.jpeg");'
          ></div>
        </div>
        <div class="flex flex-col gap-3">
          <div
            class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
            style='background-image: url("https://img.joomcdn.net/3b3434947d4a6bb8fc41f833c11702f36f782a86_original.jpeg");'
          ></div>
        </div>
      </div>
  
      <h3 class="text-[#111318] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Рубашка мужская</h3>
      <p class="text-[#111318] text-base font-normal leading-normal pb-3 pt-1 px-4">
        Рубашка — вид одежды из лёгкой ткани, покрывающей верхнюю часть тела. Исторически относится к нательному белью, но с 1960-х годов может носиться самостоятельно, не покрываясь иной одеждой.
        Как правило, состоит из воротника, полочек, спинки, кокетки, рукавов, ластовицы (треугольный кусок ткани, вшитый у основания рукава, между полочкой и спинкой). Различают рубашки с коротким (до локтя) и длинным (до запястья) рукавом.
        Главная особенность рубашки — наличие застёжки, обычно на пуговицах, реже на кнопках.
      </p>

      <h3 class="text-[#111318] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">О товаре</h3>
      <div class="p-4 grid grid-cols-2">
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Сезон</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Летний</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Состав материала</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">65 % хлопок + 35 % полиэстер</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Коллекция</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Лето</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Стиль</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Повседневный</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">Артикул</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#111318] text-sm font-normal leading-normal">386748367436</p>
        </div>
      </div>
      <div class="flex px-4 py-3 justify-start">
        <button
          class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-[#3571e9] text-white text-sm font-bold leading-normal tracking-[0.015em]"
        >
          <span class="truncate">Добавить в корзину</span>
        </button>
      </div>
    </div>
    <div class="layout-content-container flex flex-col w-[360px]">
      <h3 class="text-[#111318] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Цвет</h3>
      <div class="flex flex-wrap gap-5 p-4">
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(0, 0, 0);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(255, 255, 255);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(255, 0, 0);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(143, 201, 54);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(255, 112, 41);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
        <label
          class="size-10 rounded-full border border-[#dcdfe5] ring-[color-mix(in_srgb,#111318_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-white has-[:checked]:ring"
          style="background-color: rgb(0, 173, 156);"
        >
          <input type="radio" class="invisible" name="7c4caaa2-55e9-419f-a4a3-f9b0087fef62" />
        </label>
      </div>
      <h3 class="text-[#111318] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Размер</h3>
      <div class="flex flex-wrap gap-3 p-4">
        <label
          class="text-sm font-medium leading-normal flex items-center justify-center rounded-xl border border-[#dcdfe5] px-4 h-11 text-[#111318] has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#3571e9] relative cursor-pointer"
        >
          M
          <input type="radio" class="invisible absolute" name="9aab891a-7a29-414a-8f17-07fe579482ca" />
        </label>
        <label
          class="text-sm font-medium leading-normal flex items-center justify-center rounded-xl border border-[#dcdfe5] px-4 h-11 text-[#111318] has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#3571e9] relative cursor-pointer"
        >
          L
          <input type="radio" class="invisible absolute" name="9aab891a-7a29-414a-8f17-07fe579482ca" />
        </label>
        <label
          class="text-sm font-medium leading-normal flex items-center justify-center rounded-xl border border-[#dcdfe5] px-4 h-11 text-[#111318] has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#3571e9] relative cursor-pointer"
        >
          XL
          <input type="radio" class="invisible absolute" name="9aab891a-7a29-414a-8f17-07fe579482ca" />
        </label>
        <label
          class="text-sm font-medium leading-normal flex items-center justify-center rounded-xl border border-[#dcdfe5] px-4 h-11 text-[#111318] has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#3571e9] relative cursor-pointer"
        >
          XXL
          <input type="radio" class="invisible absolute" name="9aab891a-7a29-414a-8f17-07fe579482ca" />
        </label>
      </div>
    </div>
  </div>
</template>