<script setup>
const NuxtApp = useNuxtApp();
const loaded = ref(false);
const value = ref('')

NuxtApp.hook('page:finish', async ()=>{
    loaded.value = true;
    console.log('FINISH')
    const {data: user, status} = await useAsyncData('user', () => $fetch('https://randomuser.me/api'));
    console.log(user.value)
})
</script>

<template>
<div v-if="loaded" class="px-40 flex flex-1 justify-center py-5 bg-[#1f1f1f]">
  <div class="layout-content-container flex flex-col max-w-[1080px] flex-1">
    <div class="flex flex-wrap gap-2 p-4">
      <a class="text-[#ffffff] text-base font-medium leading-normal" href="#">Логические игры</a>
      <span class="text-[#ffffff] text-base font-medium leading-normal">/</span>
      <span class="text-[#ffffff] text-base font-medium leading-normal">Топ головоломки</span>
    </div>
    <div class="flex flex-wrap justify-between gap-3 p-4"><p class="text-[#ffffff] tracking-light text-[32px] font-bold leading-tight min-w-72">Топ товары</p></div>
    <div class="flex gap-3 p-3 flex-wrap pr-4">
      <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-[#f0f2f4] pl-4 pr-4">
        <NuxtLink :to="'/'"><a class="text-[#111318] text-sm font-medium leading-normal">Новье</a></NuxtLink>
      </div>
      <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-[#f0f2f4] pl-4 pr-4">
        <NuxtLink :to="'../top/rubik'"><a class="text-[#111318] text-sm font-medium leading-normal">Кубики рубики</a></NuxtLink>
      </div>
      <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-[#f0f2f4] pl-4 pr-4">
        <NuxtLink :to="'../top/board'"><a class="text-[#111318] text-sm font-medium leading-normal">Настольные игры</a></NuxtLink>
      </div>
      <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-[#f0f2f4] pl-4 pr-4">
        <a class="text-[#111318] text-sm font-medium leading-normal">Логические игры</a>
      </div>
      <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-[#f0f2f4] pl-4 pr-4">
        <NuxtLink :to="'../top/childish'"><a class="text-[#111318] text-sm font-medium leading-normal">Детские игры</a></NuxtLink>
      </div>
      <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-[#f0f2f4] pl-4 pr-4">
        <NuxtLink :to="'../top/promotion'"><a class="text-[#111318] text-sm font-medium leading-normal">Акции</a></NuxtLink>
      </div>
      
    </div>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
      <!--Тут лежит Nuxtlink-->
      <NuxtLink :to="'product/cloth'"><div class="flex flex-col gap-3 pb-3">

        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://cccstore.ru/upload/resize_cache/iblock/d4a/knrsh9w0skymjo5ygyor1zzcl0k7rfdw/650_650_11d96c9d9ccbb6bb2354f18596c18248f/52.webp?fv=1745323258");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Gun 356 RS</p>
            <p class="bg-yellow-600 text-[#ffffff] text-sm font-semibold font-normal leading-normal rounded-xl">-New-</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">959₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">1918₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-50%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/four'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://ir.ozone.ru/s3/multimedia-z/c1000/6864479207.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Smart four</p>
            <p class="bg-yellow-600 text-[#ffffff] text-sm font-semibold font-normal leading-normal rounded-xl">-New-</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">4586₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">5152₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-11%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/scooter'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://cccstore.ru/upload/iblock/f61/f619688eec2cb2cbe957f713ffae3752.webp?fv=1745265430");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Gan Megaminx</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">4086₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">6499₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-37%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/glass'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://cccstore.ru/upload/resize_cache/iblock/bf8/0oe8cxwt8xs0hznaccokystiitcacgok/650_650_1c09135f5a341be991cd959c6cb65cd3a/qiyi_mofangge_clock_v2_m_belo_siniy.webp?fv=1745297555");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">QiYi MoFangGe Clock</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">3150₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">6300₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-50%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/glass'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://avatars.mds.yandex.net/get-marketpic/1783887/market_wmm-8L9TqUWENBjzoChPZQ/orig");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Два ключа</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">1952₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">3904₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-50%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    </div>
    
    <div class="flex flex-wrap justify-between gap-3 p-4"><p class="text-[#ffffff] tracking-light text-[32px] font-bold leading-tight min-w-72">Рекомендуется</p></div>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
      <!--Тут лежит Nuxtlink-->
      <NuxtLink :to="'product/cloth'"><div class="flex flex-col gap-3 pb-3">

        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://lavochkashop.ru/image/cache/upload/resize_cache/iblock/731/1000_1000_140cd750bba9870f18aada2478b24840a/7317ca52d566b8f1ceed32ac8b758514-800x800.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Шахматы</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">721₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">902₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-20%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/juice'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://avatars.mds.yandex.net/get-mpic/5232221/img_id3393762137252050306.png/orig");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Рыжий кот Морской бой</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">670₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">1219₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-45%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/scooter'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://cdn1.ozone.ru/s3/multimedia-m/6260399506.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Монополия</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">314₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">628₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-50%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/glass'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://www.telegraf-spb.ru/wa-data/public/shop/products/18/76/17618/images/53036/53036.750x0.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Игральные карты</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">191₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">382₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-50%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/glass'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://www.eurosuvenir.ru/products_pictures/bg_i4070-cn.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Домино</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">299₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">400₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-25%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    </div>

    <div class="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
      <!--Тут лежит Nuxtlink-->
      <NuxtLink :to="'product/cloth'"><div class="flex flex-col gap-3 pb-3">

        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://img.joomcdn.net/7a20ba9a423dc67ffd5db3c9f083e43564bda502_original.jpeg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Marble Run Pipeline toys set</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">2032₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">5200₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-61%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/juice'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://pandasale.ru/image/cache/data/00/00001/55656/5678/546788/katamino-004-700x700.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Катамино</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">1001₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">2490₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-60%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/scooter'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://cdn1.ozone.ru/s3/multimedia-a/6496669906.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Крестики нолики</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">298₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">596₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-50%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/glass'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://ir.ozone.ru/s3/multimedia-t/c1000/6677944157.jpg");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Танграм тетрис</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">597₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">852₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-30%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    <NuxtLink :to="'product/glass'">
      <div class="flex flex-col gap-3 pb-3">
        <div
          class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
          style='background-image: url("https://cccstore.ru/upload/iblock/a84/a84697883e00e1693894520aeccd7312.webp?fv=1745265430");'
        ></div>
        <div>
          <div class="flex gap-2">
            <p class="text-[#ffffff] text-base font-medium leading-normal">Кубик Рубик 5х5</p>
          </div>
          <div class="flex gap-2">
            <p class="text-[#ff8400] text-sm font-semibold font-normal leading-normal">440₽</p>
            <p class="text-[#bbbbbb] text-sm font-normal leading-normal line-through">899₽</p>
            <p class="text-[#e6ff00] text-sm font-normal leading-normal">-51%</p>
          </div>
        </div>
      </div>
    </NuxtLink>
    </div>
  </div>
</div>
<div v-else class="px-40 flex flex-1 justify-center py-5 bg-[#1f1f1f]">
  <div class="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
    <div class="flex flex-col gap-3">
    <h1 class="text-[32px] text-[#ffffff] font-bold">Загружаем товары подождите ПЖ</h1>
      <div
        class="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl mt-32"
        style='background-image: url("https://safonovo.vyazma-gas.ru/mg-templates/mg-leader/images/loader.gif");'
      ></div>
    </div>
  </div>
</div>

</template>