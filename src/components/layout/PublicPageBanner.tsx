interface PublicPageBannerProps {
  title: string;
}

// Shared full-width banner for public section and listing pages.
export default function PublicPageBanner({ title }: PublicPageBannerProps) {
  return (
    <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-sky-500">
      <div className="mx-auto max-w-[1256px] px-4 py-8 md:px-6">
        <h1 className="text-[28px] font-bold text-white sm:text-[32px] md:text-[36px]">
          {title}
        </h1>
      </div>
    </div>
  );
}
