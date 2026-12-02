import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';

export const PhotoContext = createContext();

const PhotoContextProvider = ({ children }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiSource, setApiSource] = useState('Wikimedia Commons (Gratuit sans clé)');

  // Bonus Pagination States : 30 images par défaut comme demandé
  const [perPage, setPerPage] = useState(30);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Recherche via Pixabay API (si REACT_APP_PIXABAY_API_KEY est défini)
  const fetchFromPixabay = async (query, pageNumber, itemsPerPage, apiKey) => {
    const response = await axios.get('https://pixabay.com/api/', {
      params: {
        key: apiKey,
        q: query,
        image_type: 'photo',
        per_page: itemsPerPage,
        page: pageNumber,
        safesearch: true
      }
    });

    const formatted = (response.data.hits || []).map((item) => ({
      id: item.id,
      url: item.webformatURL,
      alt: item.tags || query,
      photographer: item.user,
      sourceUrl: item.pageURL
    }));

    setApiSource('Pixabay API');
    setImages(formatted);
    setTotalResults(response.data.totalHits || formatted.length);
  };

  // Recherche 100% gratuite via Wikimedia Commons API (aucune clé ni inscription requise)
  const fetchFromWikimedia = async (query, pageNumber, itemsPerPage) => {
    const offset = (pageNumber - 1) * itemsPerPage;
    const response = await axios.get('https://commons.wikimedia.org/w/api.php', {
      params: {
        action: 'query',
        generator: 'search',
        gsrsearch: `filetype:bitmap ${query}`,
        gsrnamespace: 6,
        gsrlimit: itemsPerPage,
        gsroffset: offset,
        prop: 'imageinfo',
        iiprop: 'url|user|extmetadata',
        iiurlwidth: 640,
        format: 'json',
        origin: '*'
      }
    });

    const pages = response.data?.query?.pages ? Object.values(response.data.query.pages) : [];
    const formatted = pages
      .filter((p) => p.imageinfo && p.imageinfo[0]?.thumburl)
      .map((p) => {
        const info = p.imageinfo[0];
        const cleanTitle = p.title.replace(/^File:/, '').replace(/\.[^/.]+$/, '');
        return {
          id: p.pageid,
          url: info.thumburl,
          alt: cleanTitle,
          photographer: info.user || 'Wikimedia Contributor',
          sourceUrl: info.descriptionurl
        };
      });

    setApiSource('Wikimedia Commons API (100% gratuit, sans clé requise)');
    setImages(formatted);
    // Wikimedia fournit un total estimé dans searchinfo
    const totalHits = response.data?.query?.searchinfo?.totalhits || 150;
    setTotalResults(Math.min(totalHits, 300));
  };

  const runSearch = useCallback(async (query, pageNumber = 1, itemsPerPage = 30) => {
    setLoading(true);
    setError(null);

    const pixabayKey = process.env.REACT_APP_PIXABAY_API_KEY;
    const hasPixabayKey = pixabayKey && pixabayKey !== 'votre_cle_api_pixabay_ici';

    try {
      if (hasPixabayKey) {
        await fetchFromPixabay(query, pageNumber, itemsPerPage, pixabayKey);
      } else {
        await fetchFromWikimedia(query, pageNumber, itemsPerPage);
      }
    } catch (err) {
      console.error('Erreur API Images:', err);
      setError("Impossible de charger les images pour le moment. Réessayez dans un instant.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <PhotoContext.Provider
      value={{
        images,
        loading,
        error,
        apiSource,
        perPage,
        setPerPage,
        page,
        setPage,
        totalResults,
        runSearch
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
};

export default PhotoContextProvider;
