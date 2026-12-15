
"use client";

import SliceIdentifier from "@/components/SliceIdentifier";
import MixedText from "@/components/Texts/MixedText";
import RichText from "@/components/Texts/RichText";
import Button from "@/components/v2-components/buttons/button";
import useDebouncedResize from "@/hooks/useDebouncedResize";
import { PrismicNextImage } from "@prismicio/next";
import { useState } from "react";

/**
 * @typedef {import("@prismicio/client").Content.TiltedCardsSlice} TiltedCardsSlice
 * @typedef {import("@prismicio/react").SliceComponentProps<TiltedCardsSlice>} TiltedCardsProps
 * @param {TiltedCardsProps}
 */
const TiltedCards = ({ slice }) => {
  const tiltedCard = [
    {
      image: slice.primary.card_a_image,
      stat_number: slice.primary.card_a_stat_number,
      stat_description: slice.primary.card_a_stat_description,
    },
    {
      image: slice.primary.card_b_image,
      stat_number: slice.primary.card_b_stat_number,
      stat_description: slice.primary.card_b_stat_description,
    },
    {
      image: slice.primary.card_c_image,
      stat_number: slice.primary.card_c_stat_number,
      stat_description: slice.primary.card_c_stat_description,
    },
  ];

  const [active, setActive] = useState(1);

  const { width } = useDebouncedResize();
  const sizeCheck = width > 1000;

  const handleMouseEnter = (index) => {
    setActive(index);
  };

  const cardAClassName =
    "1000pixel:absolute 1000pixel:-top-12 1000pixel:-left-[320px] xl:-left-[400px] 1000pixel:rotate-[-6deg]";

  const cardBClassName = "1000pixel:rotate-[4deg]";

  const cardCClassName =
    "1000pixel:absolute 1000pixel:-top-12 1000pixel:-right-[320px] xl:-right-[400px] 1000pixel:rotate-[-6deg]";

  const defaultVariation = slice.variation === "default";
  const variationB = slice.variation === "tiltedCardsB";
  const variationC = slice.variation === "tiltedCardsNoTitle";

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="universal-padding mt-0 md:mt-12"
    >
      {slice.primary.show_identifier && (
        <SliceIdentifier text={slice.primary.slice_identifier} />
      )}

      <div className="flex flex-col items-center justify-center mt-12">

        {variationB && (
          <div className="w-full">
            <RichText
              text={slice.primary.title}
              className="text-deep-green font-ambit-regular text-7xl text-left w-full lg:w-[12ch] leading-[100%]"
            />
          </div>
        )}

        {defaultVariation && (
          <MixedText
            index={1}
            texts={slice.primary.title}
            className="text-black flex items-center justify-center font-ambit-regular text-7xl text-center w-full lg:w-[10ch]"
            spanPosition="top-2 sm:top-3"
          />
        )}

        {tiltedCard && (
          <ul
            className={`mt-12 sm:mt-20 flex flex-wrap items-center justify-center gap-4 relative ${
              variationC ? "xl:gap-8" : ""
            }`}
          >
            {tiltedCard.map((item, index) => (
              <li
                key={index}
                onMouseEnter={() => {
                  if (sizeCheck || !variationC) {
                    handleMouseEnter(index);
                  }
                }}
                className={`
                  grid place-items-center place-content-center
                  w-full min-h-[300px] gap-8
                  sm:w-[300px] sm:min-h-[300px]
                  xl:w-[350px] xl:min-h-[350px]
                  2xl:w-[380px] 2xl:h-[380px]
                  rounded-2xl custom-bezier
                  transition-all duration-300 ease-out

                  ${
                    variationC
                      ? `p-6 shadow-sm border border-deep-green/30
                          ${
                            sizeCheck
                              ? active === index
                                ? "bg-bright-yellow z-20 shadow-lg"
                                : "bg-white z-10 hover:bg-bright-yellow hover:-translate-y-2 hover:shadow-lg"
                              : "bg-white active:bg-bright-yellow"
                          }`
                      : `p-2 ${
                          sizeCheck
                            ? active === index
                              ? "bg-bright-yellow z-20"
                              : "border border-deep-green z-10"
                            : "bg-bright-yellow"
                        }`
                  }

                  ${index === 0 && cardAClassName}
                  ${index === 2 && cardCClassName}
                  ${index === 1 && cardBClassName}
                `}
              >
                {/* Card Image */}
                <div
                  className={`${
                    variationC
                      ? "h-[130px] w-[130px] sm:h-[145px] sm:w-[145px] xl:h-[160px] xl:w-[160px]"
                      : "h-[80px] w-[80px] xl:h-[120px] xl:w-[120px]"
                  } flex items-center justify-center bg-gray-200 border border-black/10 rounded-full overflow-hidden`}
                >
                  <PrismicNextImage
                    field={item.image}
                    className="h-full w-full rounded-full object-cover"
                    height={160}
                    width={160}
                  />
                </div>

                {/* Card Content */}
                <div className="grid place-items-center place-content-center space-y-2">
                  <RichText
                    text={item.stat_number}
                    className="text-black font-ambit text-6xl"
                  />

                  <RichText
                    text={item.stat_description}
                    className="text-black font-ambit-regular text-2xl text-center flex items-center justify-center"
                  />
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        {variationC && (
          <Button
            className="mt-12 sm:mt-16"
            prismicLink={slice.primary.cta_link}
          >
            {slice.primary.cta_text}
          </Button>
        )}

      </div>
    </section>
  );
};

export default TiltedCards;
