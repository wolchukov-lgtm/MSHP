<script setup lang="ts">
const route = useRoute();

// When accessing /posts/1, route.params.id will be 1
const id = route.params.id;
const colour = useColour();
const colours = useColours();

let colourR = "bg-yellow-400"
let colourCor = "yellow"
function changeColour(colour) {
  if (colourCor == "yellow")  {
    colourCor = "lime"
    colourR = "bg-lime-300"
    return [colourCor, colourR]
  } else if (colourCor == "lime")  {
    colourCor = "red"
    colourR = "bg-red-500"
    return [colourCor, colourR]
  } else if (colourCor == "red")  {
    colourCor = "blue"
    colourR = "bg-sky-400"
    return [colourCor, colourR]
  } else if (colourCor == "blue")  {
    colourCor = "yellow"
    colourR = "bg-yellow-400"
    return [colourCor, colourR]
  }
}
</script>

<template>
  <header class="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f4] px-10 py-3" :class="colourR">
    <div class="flex items-center gap-4 text-[#111318]">
      <div class="size-4">
        <svg version="1.0" xmlns="http://www.w3.org/2000/svg"
          width="24px" height="24px" viewBox="0 0 560.000000 560.000000"
          preserveAspectRatio="xMidYMid meet" class="animate-bounce">

          <g transform="translate(0.000000,560.000000) scale(0.100000,-0.100000)"
          fill="#000000" stroke="none">
          <path d="M3320 5230 c-291 -35 -531 -239 -622 -530 -19 -62 -23 -96 -23 -200
          1 -164 31 -271 116 -412 44 -72 79 -68 -589 -68 -452 0 -601 -3 -610 -12 -9
          -9 -12 -158 -12 -610 0 -670 4 -635 -69 -589 -61 38 -154 79 -222 97 -98 28
          -290 26 -394 -4 -216 -62 -355 -171 -438 -342 -65 -134 -88 -229 -89 -365 0
          -200 64 -361 199 -506 194 -205 466 -282 735 -208 71 20 151 56 201 91 15 11
          37 18 50 16 l22 -3 5 -603 c4 -521 7 -604 20 -612 9 -6 227 -10 541 -10 490 0
          527 1 542 18 13 14 14 25 5 62 -17 72 -14 236 6 320 10 41 41 122 68 180 67
          138 151 226 278 288 134 65 223 86 365 86 141 0 213 -16 330 -74 194 -95 346
          -289 390 -495 18 -87 19 -229 1 -313 -7 -34 -10 -64 -8 -67 3 -3 248 -5 544
          -5 525 0 538 0 558 20 20 20 20 33 20 561 l0 541 -27 -6 c-16 -4 -78 -10 -140
          -13 -141 -7 -233 12 -362 74 -80 38 -108 59 -186 137 -79 77 -99 105 -139 186
          -62 129 -79 200 -79 335 1 199 78 400 197 519 151 150 403 233 623 206 79 -10
          89 -9 100 6 10 14 13 132 13 538 0 311 -4 527 -10 536 -8 13 -91 16 -612 20
          l-603 5 -3 22 c-2 13 5 35 16 50 108 153 146 401 93 597 -27 101 -87 226 -142
          294 -129 162 -424 270 -659 242z"/>
          </g>
        </svg>
      </div>
      <NuxtLink :to="'/'"><h2 class="text-[#111318] text-lg font-bold leading-tight tracking-[-0.015em]">ccc<b>PUZZLE</b></h2></NuxtLink>
    </div>
    <div class="flex flex-1 justify-end gap-8">
      <div class="flex items-center gap-9">
        <a class="text-[#111318] text-sm font-medium leading-normal" href="#"><b>{{ colour[1] }}</b></a>
        <UButton :ui="{ rounded: 'rounded-full' }" @click="colour = changeColour(colourCor)">Сменить цвет шапки</UButton>
        <form class="max-w-sm mx-auto">
          <select id="countries" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
            <option selected>Новосибирск</option>
            <option value="MO">Москва</option>
            <option value="SP">Санкт-Петербург</option>
            <option value="OM">Омск</option>
            <option value="HA">Хабарвск</option>
          </select>
        </form>
        <a class="text-[#111318] text-sm font-medium leading-normal" href="#"></a>
        <NuxtLink :to="'../help'"><a class="text-[#111318] text-sm font-medium leading-normal" href="#">Помощь</a></NuxtLink>
        <a class="text-[#111318] text-sm font-medium leading-normal" href="#">Корзина</a>
        <NuxtLink :to="'../login'"><a class="text-[#111318] text-sm font-medium leading-normal" href="#">Войти</a></NuxtLink>
      </div>
      <button
        class="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 bg-[#f0f2f4] text-[#111318] gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5"
      >
        <div class="text-[#111318]" data-icon="ShoppingBag" data-size="20px" data-weight="regular">
          <NuxtLink :to="'../network'"><div
            class="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-10 w-10"
            style='background-image: url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBT_h9-lRwaWR4TlaMawZNr_WvNm1XqnxRmQ&s");'
          ></div></NuxtLink>
        </div>
      </button>
    </div>
  </header>
</template>