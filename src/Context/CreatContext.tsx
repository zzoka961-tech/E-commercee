"use client";

import { getusercart } from "@/CartAction/GetUserCart.action";
import { createContext, useEffect, useState, ReactNode } from "react";

/* ================= TYPES ================= */

type CartProduct = {
  count: number;
};

type CartResponse = {
  status: string;
  data: {
    products: CartProduct[];
  };
};

type CartContextType = {
  Numberofitem: number;
  setNumberofitem: React.Dispatch<React.SetStateAction<number>>;
};

type ProviderProps = {
  children: ReactNode;
};

/* ================= CONTEXT ================= */

export const CreatContext = createContext<CartContextType | null>(null);

export function CreatContextprovider({ children }: ProviderProps) {
  const [Numberofitem, setNumberofitem] = useState<number>(0);

  async function getloggedusercart() {
    const res: CartResponse = await getusercart();
    

    if (res.status === "success") {
      let sum = 0;

      res.data.products.forEach((product) => {
        sum += product.count;
      });

      setNumberofitem(sum);
    }else{
      console.log(res);
      
    }
  }

  // ✅ دلوقتي بقوا جوه الفنكشن
  useEffect(() => {
    getloggedusercart();
  }, []);

  return (
    <CreatContext.Provider value={{ Numberofitem, setNumberofitem }}>
      {children}
    </CreatContext.Provider>
  );
}
