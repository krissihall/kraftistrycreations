// src/env.d.ts
export {}

declare global {
  // Define the global variable provided by the CDN script
  // const EtsyMiniShop: any;
  const Etsy: any;
  
  // // Or extend the Window interface
  interface Window {
  //   EtsyMiniShop: any;
    Etsy: any;
  }

  // declare var Etsy: {
  //   Mini: {
  //     render: (config: {
  //       user: string;
  //       shop_id: string;
  //       section_id: string;
  //       type: string;
  //       config: string;
  //       layout: string;
  //       place: string;
  //     }) => void;
  //   };
  // };
}
