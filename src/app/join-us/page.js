
import RichTextRenderer from "@/components/v2-components/RichTextRenderer";
import { fetchPrismicSingleDocument } from "@/lib/prismicDb";
import { maxwidth } from "@/utils/helperClasses";
import { PrismicNextImage } from "@prismicio/next";
import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";

export default async function Page() {
  const page = await fetchPrismicSingleDocument("join_us");

  if (!page) return <p>No page</p>;

  const removePagePadding = true;

  return (
    <main className={`${maxwidth} mt-3`}>
      <div className="flex items-center justify-center gap-2 md:gap-10 mb-10">

        {/* Left Side Image */}
        {page.data.left_image?.url && (
          <PrismicNextImage
            field={page.data.left_image}
            className="w-24 h-auto md:w-60"
          />
        )}

        {/* Title and Subtitle */}
      {/* Title and Subtitle */}
<div className="flex flex-col">
  {page.data.title_new && (
    <h1 className="text-black text-center text-3xl md:text-6xl font-ambit-regular mb-6">
      {page.data.title_new}
    </h1>
  )}

  {page.data.sub_title_new && (
    <p className="text-black text-center text-lg md:text-3xl font-ambit-regular mb-6">
      {page.data.sub_title_new}
    </p>
  )}
</div>

        {/* Right Side Image */}
        {page.data.right_image?.url && (
          <PrismicNextImage
            field={page.data.right_image}
            className="w-24 h-auto md:w-60"
          />
        )}
      </div>

      <SliceZone
        slices={page.data.slices}
        components={components}
        context={{ removePagePadding }}
      />
    </main>
  );
}

export async function generateMetadata() {
  const page = await fetchPrismicSingleDocument("join_us");

  if (!page) {
    return {
      title: "Join Us",
    };
  }

  return {
    title: page.data.meta_title,
    description: page.data.meta_description,
  };
}
