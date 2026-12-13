import { FaRegCalendar } from "react-icons/fa";
import insightsupdates_image1 from "../../assets/insightsupdates_image1.svg";
import insightsupdates_image2 from "../../assets/insightsupdates_image2.svg";
import insightsupdates_image3 from "../../assets/insightsupdates_image3.svg";

function Home_Insights_Updates() {
  return (
    <section
      id="home-insights-updates-section"
      className="px-5 py-10 sm:px-10 sm:py-12 md:px-20 md:py-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <h2 className="text-4xl insights-text sm:text-5xl md:text-6xl font-semibold basis-[35%]">
          Insights &amp; Updates
        </h2>
        <p className="text-base insights-description sm:text-lg md:text-xl basis-[100%] md:basis-[33%] text-gray-700">
          Our creativity is limitless. We craft bold, innovative campaigns that
          captivate, connect, and leave a lasting impression on your audience.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 my-10 md:my-20">
        {/* Main Article */}
        <article className="flex flex-col gap-4 lg:gap-6">
          <img
            src={insightsupdates_image1}
            alt="Innovation Beyond Imagination editorial visual"
            loading="lazy"
            decoding="async"
            className="w-full h-auto rounded-md"
          />
          <h3 className="text-2xl sm:text-3xl font-medium">
            Innovation Beyond Imagination
          </h3>
          <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
            <FaRegCalendar aria-hidden="true" />
            <p>July 22, 2024</p>
          </div>
        </article>

        {/* Other Articles */}
        <div className="flex flex-col gap-6">
          {[
            {
              img: insightsupdates_image2,
              title: "Turning Bold Ideas Into Reality",
            },
            {
              img: insightsupdates_image3,
              title: "Where Design Reimagines the Future",
            },
          ].map((article) => (
            <article
              key={article.title}
              className="flex flex-col md:flex-row gap-4 lg:gap-6"
            >
              <img
                src={article.img}
                alt={article.title}
                loading="lazy"
                decoding="async"
                className="w-full md:w-72 h-auto rounded-md"
              />
              <div className="flex flex-col justify-center gap-4">
                <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                  <FaRegCalendar aria-hidden="true" />
                  <p>July 22, 2024</p>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-medium">
                  {article.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home_Insights_Updates;
