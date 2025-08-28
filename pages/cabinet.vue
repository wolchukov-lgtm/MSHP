<script setup>
definePageMeta({
  middleware: ["auth"]

});
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

</script>
<template>
  <body>
    <div class="relative flex size-full min-h-screen flex-col bg-[#1f1f1f] group/design-root overflow-x-hidden" style='font-family: "Work Sans", "Noto Sans", sans-serif;'>
      <div class="layout-container flex h-full grow flex-col">
        <div class="px-40 flex flex-1 justify-center py-5">
          <div class="layout-content-container flex flex-col max-w-[960px] flex-1">
            <p class="text-[#ffffff] text-sm font-normal leading-normal pb-3 pt-1 px-4">Welcome</p>
            <h2 class="text-[#ffffff] tracking-light text-[28px] font-bold leading-tight px-4 text-left pb-3 pt-5">Welcome to <b>cccPUZZLE</b></h2>
            
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-[72px] py-2 justify-between">
              <div class="flex items-center gap-4">
                <div
                  class="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-fit"
                  style='background-image: url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBT_h9-lRwaWR4TlaMawZNr_WvNm1XqnxRmQ&s");'
                ></div>
                <div class="flex flex-col justify-center">
                  <p class="text-[#0d131b] text-base font-medium leading-normal line-clamp-1">MSHP cone</p>
                  <p class="text-[#4c6a9a] text-sm font-normal leading-normal line-clamp-2">Director • Savings</p>
                </div>
              </div>
              <div class="shrink-0">
                <div class="text-[#0d131b] flex size-7 items-center justify-center" data-icon="CaretRight" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <h3 class="text-[#0d131b] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Recent Transactions</h3>
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-[72px] py-2 justify-between">
              <div class="flex items-center gap-4">
                <div
                  class="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-fit"
                  style='background-image: url("https://cdn.usegalileo.ai/stability/1353f698-79a3-4224-a32f-c67d8fc6969a.png");'
                ></div>
                <div class="flex flex-col justify-center">
                  <p class="text-[#0d131b] text-base font-medium leading-normal line-clamp-1">Transfer from users</p>
                  <p class="text-[#4c6a9a] text-sm font-normal leading-normal line-clamp-2">Nov 25</p>
                </div>
              </div>
              <div class="shrink-0"><p class="text-[#0d131b] text-base font-normal leading-normal">+$3,000</p></div>
            </div>
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-[72px] py-2 justify-between">
              <div class="flex items-center gap-4">
                <div class="text-[#0d131b] flex items-center justify-center rounded-lg bg-[#e7ecf3] shrink-0 size-12" data-icon="Briefcase" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z"
                    ></path>
                  </svg>
                </div>
                <div class="flex flex-col justify-center">
                  <p class="text-[#0d131b] text-base font-medium leading-normal line-clamp-1">Paycheck</p>
                  <p class="text-[#4c6a9a] text-sm font-normal leading-normal line-clamp-2">Oct 15</p>
                </div>
              </div>
              <div class="shrink-0"><p class="text-[#0d131b] text-base font-normal leading-normal">+$5,000</p></div>
            </div>
            <div class="flex px-4 py-3">
              <NuxtLink :to="'/'"><button
                class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-[#e7ecf3] text-[#0d131b] text-base font-bold leading-normal tracking-[0.015em]"
              >
                <span class="truncate">Go to the main page</span>
              </button></NuxtLink>
            </div>
            <h3 class="text-[#0d131b] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Quick Actions</h3>
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-14 justify-between">
              <div class="flex items-center gap-4">
                <div
                  class="text-[#0d131b] flex items-center justify-center rounded-lg bg-[#e7ecf3] shrink-0 size-10"
                  data-icon="ArrowUpRight"
                  data-size="24px"
                  data-weight="regular"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path>
                  </svg>
                </div>
                <p class="text-[#0d131b] text-base font-normal leading-normal flex-1 truncate">Send money</p>
              </div>
              <div class="shrink-0">
                <div class="text-[#0d131b] flex size-7 items-center justify-center" data-icon="CaretRight" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-14 justify-between">
              <div class="flex items-center gap-4">
                <div
                  class="text-[#0d131b] flex items-center justify-center rounded-lg bg-[#e7ecf3] shrink-0 size-10"
                  data-icon="ArrowDownLeft"
                  data-size="24px"
                  data-weight="regular"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z"></path>
                  </svg>
                </div>
                <p class="text-[#0d131b] text-base font-normal leading-normal flex-1 truncate">Request money</p>
              </div>
              <div class="shrink-0">
                <div class="text-[#0d131b] flex size-7 items-center justify-center" data-icon="CaretRight" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-14 justify-between">
              <div class="flex items-center gap-4">
                <div class="text-[#0d131b] flex items-center justify-center rounded-lg bg-[#e7ecf3] shrink-0 size-10" data-icon="ChartLine" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z"
                    ></path>
                  </svg>
                </div>
                <p class="text-[#0d131b] text-base font-normal leading-normal flex-1 truncate">Invest</p>
              </div>
              <div class="shrink-0">
                <div class="text-[#0d131b] flex size-7 items-center justify-center" data-icon="CaretRight" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-14 justify-between">
              <div class="flex items-center gap-4">
                <div class="text-[#0d131b] flex items-center justify-center rounded-lg bg-[#e7ecf3] shrink-0 size-10" data-icon="Umbrella" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M240,126.63A112.44,112.44,0,0,0,51.75,53.75a111.56,111.56,0,0,0-35.7,72.88A16,16,0,0,0,32,144h88v56a32,32,0,0,0,64,0,8,8,0,0,0-16,0,16,16,0,0,1-32,0V144h88a16,16,0,0,0,16-17.37ZM32,128l0,0a96.15,96.15,0,0,1,76.2-85.89C96.48,58,81.85,86.11,80.17,128Zm64.15,0c1.39-30.77,10.53-52.81,18.3-66.24A106.44,106.44,0,0,1,128,43.16a106.31,106.31,0,0,1,13.52,18.6C154.8,84.7,159,109.28,159.82,128Zm79.65,0c-1.68-41.89-16.31-70-28-85.94A96.07,96.07,0,0,1,224,128Z"
                    ></path>
                  </svg>
                </div>
                <p class="text-[#0d131b] text-base font-normal leading-normal flex-1 truncate">Insure</p>
              </div>
              <div class="shrink-0">
                <div class="text-[#0d131b] flex size-7 items-center justify-center" data-icon="CaretRight" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-4 bg-[#f8f9fc] px-4 min-h-14 justify-between">
              <div class="flex items-center gap-4">
                <div class="text-[#0d131b] flex items-center justify-center rounded-lg bg-[#e7ecf3] shrink-0 size-10" data-icon="CreditCard" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path
                      d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z"
                    ></path>
                  </svg>
                </div>
                <p class="text-[#0d131b] text-base font-normal leading-normal flex-1 truncate">Credit</p>
              </div>
              <div class="shrink-0">
                <div class="text-[#0d131b] flex size-7 items-center justify-center" data-icon="CaretRight" data-size="24px" data-weight="regular">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</template>