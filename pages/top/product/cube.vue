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
        <NuxtLink :to="'../rubik'"><a class="text-[#ffffff] text-base font-medium leading-normal" href="#">Кубики рубики</a></NuxtLink>
        <span class="text-[#ffffff] text-base font-medium leading-normal">/</span>
        <a class="text-[#ffffff] text-base font-medium leading-normal" href="#">Топ товары</a>
        <span class="text-[#ffffff] text-base font-medium leading-normal">/</span>
        <span class="text-[#ffffff] text-base font-medium leading-normal">Gun 356 RS</span>
      </div>
      <div class="flex flex-wrap justify-between gap-3 p-4">
        <div class="flex min-w-72 flex-col gap-3">
          <p class="text-[#ffffff] tracking-light text-[32px] font-bold leading-tight">Gun 356 RS</p>
          <div class="flex flex-wrap flex-row gap-3 p-4">
            <p class="text-[#ffffff] text-sm font-normal leading-normal">959₽</p>
            <p class="text-[#ffffff] text-sm font-normal leading-normal">★ 5</p>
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
              style='background-image: url("https://cccstore.ru/upload/resize_cache/iblock/d4a/knrsh9w0skymjo5ygyor1zzcl0k7rfdw/650_650_11d96c9d9ccbb6bb2354f18596c18248f/52.webp?fv=1745323258");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
              style='background-image: url("https://avatars.mds.yandex.net/get-mpic/1930823/img_id5409899849124731458.jpeg/orig");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl saturate-200"
              style='background-image: url("https://img.joomcdn.net/2b34f975ee4e5c695f8987e3a846a8e01a8d058c_original.jpeg");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl grayscale-100"
              style='background-image: url("https://cdn1.ozone.ru/s3/multimedia-g/6448383616.jpg");'
            ></div>
          </div>
          <div class="flex flex-col gap-3">
            <div
              class="w-25 bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
              style='background-image: url("https://i.ebayimg.com/images/g/tzsAAOSwFRdg1fmY/s-l1600.jpg");'
            ></div>
          </div>
          
        </div>
        <div
          class="w-138 h-138 bg-center bg-no-repeat aspect-square bg-cover rounded-xl mt-4"
          style='background-image: url("https://cccstore.ru/upload/resize_cache/iblock/d4a/knrsh9w0skymjo5ygyor1zzcl0k7rfdw/650_650_11d96c9d9ccbb6bb2354f18596c18248f/52.webp?fv=1745323258");'
        ></div>
      </div>

      <h3 class="text-[#ffffff] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">О товаре</h3>
      <div class="p-4 grid grid-cols-2">
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Производитель</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Gan</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Сложность</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Средняя</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Материал</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Пластик</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Магниты</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Нет</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pr-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">Артикул Маркета</p>
        </div>
        <div class="flex flex-col gap-1 border-t border-solid border-t-[#dcdfe5] py-4 pl-2">
          <p class="text-[#ffffff] text-sm font-normal leading-normal">386748367436</p>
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
      </div>
      <div class="flex flex-row">
        <h1 class="text-[#ffffff] text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">959₽</h1>
        <h3 class="text-[#ffffff] text-lg leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 line-through">1918₽</h3>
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
        Многим понравился Gan R. Это была неплохой кубик Рубика 3х3, который хорошо крутился и мало стоил. Но все-таки у этой развивающей головоломки для взрослых и детей были недоработки. 
        Gan выпустили вторую версию скоростного кубика Рубика 3 на 3 и назвали ее Gan 356 RS 3x3x3.
        По сути в новой головоломке 2 главных изменения. Первое, которое вы заметите сразу, – цветовая схема. Она стала гораздо ярче и теперь совпадает с цветовой схемой топовых моделей.
        Второе улучшение скрыто уже внутри, под центральной крышечкой. Gan изменили систему настройки развивающей игрушки, теперь она напоминает систему Numerical. 
        У гайки есть 2 активных положения, на третьем гайку можно снять. Запасных в комплекте нет. Это немного странно, поскольку 2 положения явно недостаточно. Но зато при покупке вы платите только за кубик Рубика для спидкубинга и не переплачиваете за аксессуары.
        Для того, чтобы сохранить цену на прежнем уровне, Gan пришлось пойти на некоторые уступки. Это коснулось коробки. Теперь она максимально простая. Вы больше не получите того удовольствия от распаковки сравнительно бюджетного кубика Рубика, что получали с другими их моделями.
      </p>
      <!-- <h3 class="text-[#111318] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Комментраии</h3>
      <div class="flex flex-wrap gap-3 p-4">
        <div id="users">
          <div class="p-4">
          <div class="flex items-stretch justify-between gap-4 rounded-xl">
            <div class="flex flex-[2_2_0px] flex-col gap-4">
              <div class="flex flex-col gap-1">
                <p class="text-[#111418] text-base font-normal leading-tight">Город: {{ user }}</p>
              </div>
              <button
                class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-8 px-4 flex-row-reverse bg-[#f0f2f4] text-[#111418] text-sm font-medium leading-normal w-fit"
              >
                <span class="truncate">Read more</span>
              </button>
            </div>
            <div
              class="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl flex-1"
              style='background-image: url("https://cdn.usegalileo.ai/stability/2beee341-a9e5-4499-8314-484844361b69.png");'
            ></div>
          </div>
          </div>
        </div>
      </div> -->
    </div>
  </div>
</template>