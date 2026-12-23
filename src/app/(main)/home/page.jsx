import CategoryBlock from "@/components/category_block";
import ImageSlider from "@/components/image_slider";
import Wip from "@/components/wip";
import locale from "@/locale.json";

/*<Helmet>
		<title>توهو چیست؟ | معرفی دنیای توهو به فارسی</title>
		<meta name="description" content="همه چیز درباره‌ی دنیای توهو: معرفی بازی‌ها، شخصیت‌ها، موسیقی‌ها و آثار طرفداری، مخصوص فارسی‌زبانانی که به انیمه و گیم علاقه دارن."></meta>
		<meta property="og:title" content="touhou iran" />
  		<meta property="og:description" content="کامیونیتی فارسی توهو" />
  		<meta property="og:image" content="https://touhou.ir/icon.png" />
  		<meta property="og:url" content="https://touhou.ir" />
	</Helmet>*/

const recentChanges = ["/games/soku","/games", "/characters/meiling/", "/characters/patchouli/", "/characters/sakuya/","/characters/flandre/"]
const images = [
"/slider/top1.jpg",
"/slider/top2.jpg",
"/slider/top3.jpg",
"/slider/top4.jpg",
"/slider/1306916.jpg",
"/slider/1314592.jpg",
"/slider/1314611.jpg",
"/slider/1314833.png",
"/slider/478488.png",
"/slider/545647.png",
"/slider/672585.jpg",
"/slider/676561.png",
"/slider/685387.jpg",
"/slider/701369.png",
"/slider/837756.png",
"/slider/915109.jpg",
]

export const metadata = {
	title: "توهو چیست؟ | معرفی دنیای توهو به فارسی",
	description: "همه چیز درباره‌ی دنیای توهو: معرفی بازی‌ها، شخصیت‌ها، موسیقی‌ها و آثار طرفداری، مخصوص فارسی‌زبانانی که به انیمه و گیم علاقه دارن.",

	icons: {
		icon: [
			{url: "/icon.png",}
		],
	},

	openGraph: {
		title: "touhou.ir",
		description: "کامیونیتی فارسی توهو",
		url: "https://touhou.ir",
		images: [{url: "https://touhou.ir/icon.png"}],
		siteName: "touhou.ir"
	}

}

export default function Home() {
  return (
    <>
      <div className="scheme-home">
        <Wip />
        <ImageSlider images={images} />
        <div className="bg-linear-to-t from-background to-transparent h-50 w-full absolute -mt-50 z-2" />
        <div className="bg-background h-fit w-full flex flex-col justify-center items-center pt-16">
          <div className="shadow-4 shadow-[0px_0px_100px] bg-6 items-center justify-items-center flex lg:flex-row-reverse lg:items-end flex-col w-9/10 rounded-2xl  mb-8">
            <div className="grid self-center w-4/5 lg:w-3/5 lg:mr-8" dir="rtl">
              <h1 className="text-2xl lg:text-[40px]">{locale.mainpagetitle}</h1>
              <h4 className="lg:text-2xl sm:mt-4 sm:mb-4 mt-4 mb-2">
                {locale.introductiontitle}
              </h4>
              <p className="text-md lg:text-xl">
                {locale.intdoductiontext1}
                <br />
                <br />
                {locale.introductiontext2}
                <br />
                <br />
                {locale.introductiontext3}
              </p>
            </div>
            <div className="m-6 lg:mask-t-from-90% lg:mask-t-to-99% lg:mask-l-from-90% lg:mask-l-to-99% lg:mask-b-from-90% lg:mask-b-to-99% lg:bg-[url(/homepage/touhou6gameplay.jpg)] lg:w-full lg:h-full lg:min-h-203.75 bg-no-repeat lg:scale-100 lg:self-end lg:mask-r-from-40% lg:mask-r-to-70% lg:rounded-l-2xl lg:bg-right lg:bg-cover bg-position-[50%-10%] bg-[url(/homepage/content-phone.png)] min-h-90 w-full"></div>
          </div>
          <div className="flex h-max grow shrink basis-[21%] flex-wrap justify-center w-9/10 flex-row-reverse gap-8 mb-8">
            <CategoryBlock
              title="بازی های توهو"
              img="/homepage/games.jpg"
              url="/games"
            />
            <CategoryBlock
              title="موزیک های توهو"
              img="/homepage/music.jpg"
              url="/music"
            />
            <CategoryBlock
              title="فن گیم های توهو"
              img="/homepage/fangames.png"
              url="/fangames"
            />
            <CategoryBlock
              title="مانگا های توهو"
              img="/homepage/manga.jpg"
              url="/manga"
            />
            <CategoryBlock
              title="انیمه های توهو"
              img="/homepage/anime.jpg"
              url="/anime"
            />
            <CategoryBlock
              title="کاراکتر های توهو"
              img="/homepage/characters.jpg"
              url="/characters"
            />
            <CategoryBlock
              title="سرور دیسکورد"
              img="/homepage/discord.jpeg"
              url={locale.serverlink}
              blank={true}
            />
          </div>
        </div>
      </div>
    </>
  );
}
