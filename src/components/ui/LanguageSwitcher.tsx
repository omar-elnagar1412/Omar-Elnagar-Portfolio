"use client";

import { useState, useTransition } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Globe, ChevronDown,ChevronUp, Loader2  } from "lucide-react";
import { Button } from "./button";

const locales = [
  { code: "en", name: "English" },
  { code: "ar", name: "العربية" },
  { code: "fr", name: "Français" },
  { code: "hi", name: "हिन्दी" },
  { code: "zh", name: "中文" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "tr", name: "Türkçe" },
  { code: "ru", name: "Русский" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
] as const;

export function LanguageSwitcher() {
 const [isOpen , setIsOpen]=useState(false)
 const router = useRouter()
 const pathname =usePathname()
 const locale = useLocale()
 const [isPending,startTransition] = useTransition()
 const currentLocale = locales.find((items)=>items.code===locale)
 const changeLocale = (nextLocale:(typeof locales)[number]['code'])=>{
    setIsOpen(false)
    if(locale === nextLocale) return
    startTransition(()=>{
        router.replace(pathname,{locale:nextLocale})
    })
 }
 return(
  <div className="relative">
   <Button
   onClick={()=>setIsOpen((prev)=>!prev)}
   disabled={isPending}
   aria-expanded={isOpen}
   className="cursor-pointer   rounded-full "
   >
    <Globe/>
     {currentLocale?.name ?? locale}
     {isOpen ? <ChevronUp/>:<ChevronDown/>}
   </Button>
   {isOpen && (
    <div className='absolute w-full flex flex-col gap-2 shadow-xl justify-center items-center  bg-background rounded-lg p-2' >
     {locales.map((lang)=>(
        <Button
         key={lang.code} 
         className="rounded-full cursor-pointer justify-center"   
         onClick={()=>
          (changeLocale(lang.code))}
            variant={lang.code === locale ? "default" : "outline"}>
            {lang.name}
            {isPending && <Loader2/>}

        </Button>
     ))}
     </div>
   )

   }
  </div>
 )
 
 
}