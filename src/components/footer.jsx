"use client";
import { usePathname } from "next/navigation";
import AnimateEnter from "./animate_enter";
import locale from "@/locale.json";

const ResourceContent = (props) => {
  return (
    <div className="flex flex-row-reverse justify-between">
      <div
        className="text-[22px] lg:text-[28px] ml-4 text-1 basis-1/3 text-nowrap"
        dir="rtl"
      >
        {props.title}
      </div>
      <div className="justify-center items-center basis-2/3 flex">
        <a
          className="hover:scale-125 transition text-[18px] text-center self-center dejavu rounded-2xl p-2 text-9 bg-5"
          target="_blank"
          href={props.link}
        >
          {props.linkTitle}
        </a>
      </div>
    </div>
  );
};

const FooterCard = ({ children, link }) => {
    const CLASSES = "bg-4 h-19/20 p-4 rounded-2xl border-solid border-t-1 border-l-1 border-r-1 m-4 shadow-8 shadow-xl"
  return (
    <AnimateEnter>
      {(link && (
        <a target="_blank" href={link}>
          <div className={`group ${CLASSES}`}>
            {children}
          </div>
        </a>
      )) || (
        <div className={`${CLASSES} justify-between flex-col pl-8 pr-8 flex`}>
          {children}
        </div>
      )}
    </AnimateEnter>
  );
};

export default function Footer() {
  const path = usePathname().match(/^\/([^\/]+)\//)[1];
  return (
    <div className={`bg-6 w-full scheme-${path} mask-t-from-90% mask-t-to-99%`}>
      <div className="flex flex-row-reverse bg-transparent h-max justify-self-center text-[64px] text-right items-stretch justify-evenly justify-items-center align-center relative z-10 grow shrink basis-[21%] flex-wrap pt-8 pb-8">
        <FooterCard link={locale.serverlink}>
          <div className="koodak text-1 text-[44px] text-center">
            {locale.discordembedtitle}
          </div>
          <div className="flex flex-row-reverse justify-center">
            <div className="m-4">
              <div className="koodak text-wrap text-1 text-center text-sm md:text-[24px] dejavu">
                discord.gg/k4KKB24aE8
              </div>
              <div className="flex flex-col">
                <img
                  className="rounded-[64px] w-32 m-auto"
                  src="/footer/touhouir.png"
                />
                <img
                  className="max-w-1 lg:max-w-32 m-auto invisible hover:visible group-hover:visible"
                  src="/footer/remilia.gif"
                />
              </div>
            </div>
          </div>
        </FooterCard>
        <FooterCard link={locale.chatlink}>
          <div className="koodak text-1 text-[44px] text-center">
            {locale.telegramembedtitle}
          </div>
          <div className="flex flex-row-reverse justify-center">
            <div className="m-4">
              <div className="koodak text-1 text-center text-[24px] dejavu">
                t.me/touhouir
              </div>
              <div className="flex flex-col">
                <img
                  className="rounded-[64px] w-32 m-auto"
                  src="/footer/touhouir.png"
                />
                <img
                  className="max-w-1 lg:max-w-32 m-auto invisible hover:visible group-hover:visible"
                  src="/footer/remilia.gif"
                />
              </div>
            </div>
          </div>
        </FooterCard>
        <FooterCard>
          {" "}
          <div
            className="text-[32px] max-h-fit mb-2 text-center lg:text-left lg:text-[90%] text-1 basis-1/3 items-center flex"
            dir="rtl"
          >
            {locale.resourcesname}
          </div>
          <div className="flex flex-col basis-2/3 gap-7.5">
            <ResourceContent
              title={locale.resource1name}
              link={locale.resource1link}
              linkTitle={locale.resource1linkname}
            />
            <ResourceContent
              title={locale.resource2name}
              link={locale.resource2link}
              linkTitle={locale.resource2linkname}
            />
            <ResourceContent
              title={locale.resource3name}
              link={locale.resource3link}
              linkTitle={locale.resource3linkname}
            />
            <ResourceContent
              title="دنپا:"
              link="https://denpa.touhou.ir"
              linkTitle="denpa.ir"
            />
          </div>
        </FooterCard>
      </div>
      <div className="m-4 text-xl text-center text-1 dejavu">
        Touhou Project is a series created by ZUN of Team Shanghai Alice. All
        rights to original content belong to their respective owners.
      </div>
    </div>
  );
}
