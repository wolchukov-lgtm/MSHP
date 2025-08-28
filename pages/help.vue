<template>
<div class="relative flex size-full min-h-screen flex-col bg-[#1f1f1f] group/design-root overflow-x-hidden" style='font-family: Newsreader, "Noto Sans", sans-serif;'>
    <div class="layout-container flex h-full grow flex-col">
        <div class="gap-1 px-6 flex flex-1 justify-center py-5">
          <div class="layout-content-container flex flex-col w-80">
            <div class="flex h-full min-h-[700px] flex-col justify-between bg-[#1f1f1f]">
                <div class="flex flex-col gap-4">
                    <div class="flex flex-col gap-2">
                        <div class="flex items-center gap-3 px-3 py-2 rounded-xl bg-[#555555]">
                            <div class="text-[#ffffff]" data-icon="House" data-size="24px" data-weight="fill">
                            
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Главная</p>
                            </div>
                            <div class="flex items-center gap-3 px-3 py-2">
                            <div class="text-[#ffffff]" data-icon="FireSimple" data-size="24px" data-weight="regular">
                                
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Мой заказ</p>
                            </div>
                            <div class="flex items-center gap-3 px-3 py-2">
                            <div class="text-[#ffffff]" data-icon="PlayCircle" data-size="24px" data-weight="regular">
                                
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Возвраты и отмены</p>
                            </div>
                            <div class="flex items-center gap-3 px-3 py-2">
                            <div class="text-[#ffffff]" data-icon="FolderSimple" data-size="24px" data-weight="regular">
                                
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Доставка</p>
                            </div>
                            <div class="flex items-center gap-3 px-3 py-2">
                            <div class="text-[#ffffff]" data-icon="Clock" data-size="24px" data-weight="regular">
                                
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Оплата</p>
                            </div>
                            <div class="flex items-center gap-3 px-3 py-2">
                            <div class="text-[#ffffff]" data-icon="Video" data-size="24px" data-weight="regular">
                                
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Товары</p>
                            </div>
                            <div class="flex items-center gap-3 px-3 py-2">
                            <div class="text-[#ffffff]" data-icon="Video" data-size="24px" data-weight="regular">
                                
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Настройки и безопасность</p>
                            </div>
                            <div class="flex items-center gap-3 px-3 py-2">
                            <div class="text-[#ffffff]" data-icon="Video" data-size="24px" data-weight="regular">
                                
                            </div>
                            <p class="text-[#ffffff] text-sm font-medium leading-normal">Акции, баллы и бонусы</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="layout-content-container flex flex-col max-w-[960px] flex-none w-64">
                <h1 class="text-[#ffffff] text-[52px] font-bold my-5">Главная</h1>
                <h1 class="text-[#cecece] text-[22px]">Мой заказ</h1>
                <p class="text-[#8b8b8b] text-sm font-medium leading-normal my-3">Как посмотреть статус заказа<br></br>
                    Как редактировать заказ<br></br>
                    Как отменить заказ<br></br>
                    Как получить заказ<br></br>
                    Не получается сделать заказ
                </p>

                <h1 class="text-[#cecece] text-[22px] mt-12">Возвраты и отмены</h1>
                <p class="text-[#8b8b8b] text-sm font-medium leading-normal my-3">
                    Как вернуть товар<br></br>
                    Условия и сроки возврата<br></br>
                    Когда вернутся деньги за отмену или возврат<br></br>
                    Почему мой заказ отменили<br></br>
                    Ремонт гарантийных товаров
                </p>

                <h1 class="text-[#cecece] text-[22px] mt-12">Доставка</h1>
                <p class="text-[#8b8b8b] text-sm font-medium leading-normal my-3">
                    Стоимость доставки<br></br>
                    Способы доставки<br></br>
                    Примерка одежды и обуви<br></br>
                    Доставка за пределы России
                </p>
            </div>
            <div class="layout-content-container flex flex-col max-w-[960px] flex-none w-64 mt-16">
                <h1 class="text-[#cecece] text-[22px] mt-12">Оплата</h1>
                <p class="text-[#8b8b8b] text-sm font-medium leading-normal my-3">
                    Способы оплаты<br></br>
                    Ошибка при оплате<br></br>
                    Чеки и документы<br></br>
                    Premium-баллы<br></br>
                    <br></br>
                </p>

                <h1 class="text-[#cecece] text-[22px] mt-12">Товары</h1>
                <p class="text-[#8b8b8b] text-sm font-medium leading-normal my-3">
                    Уценённые товары<br></br>
                    Предзаказ товаров<br></br>
                    Покупка средств реабилитации<br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                </p>

                <h1 class="text-[#cecece] text-[22px] mt-12">Настройки и безопасность</h1>
                <p class="text-[#8b8b8b] text-sm font-medium leading-normal my-3">
                    Мошенничество в интернете<br></br>
                    Как защитить аккаунт от взлома<br></br>
                    Программа Bug Bounty
                </p>
            </div>
            <div class="layout-content-container flex flex-col max-w-[960px] flex-none w-64 mt-16">
                <h1 class="text-[#cecece] text-[22px] mt-12">Акции и бонусы</h1>
                <p class="text-[#8b8b8b] text-sm font-medium leading-normal my-3">
                    Акции<br></br>
                    Подарочные сертификаты<br></br>
                    Купоны и кодовые слова<br></br>
                    Как успеть купить товар на распродаже
                </p>
            </div>
        </div>
    </div>
</div>
</template>