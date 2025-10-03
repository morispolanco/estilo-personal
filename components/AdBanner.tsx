import React from 'react';

interface AdBannerProps {
  imageUrl: string;
  link: string;
  text: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ imageUrl, link, text }) => {
  if (!imageUrl) return null;

  return (
    <aside className="w-full sticky top-8">
      <div className="bg-gray-100 p-4 rounded-lg border">
        <h3 className="text-lg font-semibold text-brand-dark mb-4 text-center">Publicidad</h3>
        <div className="border-2 border-dashed border-gray-300 p-2 rounded-md">
          <a href={link} target="_blank" rel="noopener noreferrer" className="relative block group">
            <img
              src={imageUrl}
              alt="Anuncio"
              className="w-full h-auto object-cover rounded"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null; // prevents looping
                target.src = 'https://picsum.photos/seed/error/300/600';
              }}
            />
            {text && (
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-black bg-opacity-60 text-white text-center text-sm group-hover:underline">
                {text}
              </div>
            )}
          </a>
        </div>
      </div>
    </aside>
  );
};

export default AdBanner;
