import { useState, useEffect } from 'react';
import { Article } from '@/types/constitution';
import constitutionData from '@/data/constitution_of_india.json';

export const useConstitutionData = () => {
  const [articles] = useState<Article[]>(constitutionData as Article[]);
  const [loading] = useState(false);

  const searchArticles = (query: string, articleNumber?: number) => {
    if (!query && !articleNumber) return articles;

    return articles.filter(article => {
      const matchesQuery = query ? 
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.description.toLowerCase().includes(query.toLowerCase()) : true;
      
      const matchesNumber = articleNumber !== undefined ? 
        article.article === articleNumber : true;

      return matchesQuery && matchesNumber;
    });
  };

  const getArticleByNumber = (articleNumber: number): Article | undefined => {
    return articles.find(article => article.article === articleNumber);
  };

  const getArticleCategories = () => {
    const categories = [
      { name: 'Preamble', range: [0, 0] },
      { name: 'Union and Territory', range: [1, 4] },
      { name: 'Citizenship', range: [5, 11] },
      { name: 'Fundamental Rights', range: [12, 35] },
      { name: 'Directive Principles', range: [36, 51] },
      { name: 'Fundamental Duties', range: [51, 51] },
      { name: 'Union Executive', range: [52, 78] },
      { name: 'Parliament', range: [79, 123] },
      { name: 'Legislative Powers', range: [124, 147] },
      { name: 'Judiciary', range: [124, 147] },
      { name: 'Union Territories', range: [239, 242] },
      { name: 'Elections', range: [324, 329] },
      { name: 'Emergency Provisions', range: [352, 360] },
      { name: 'Amendment', range: [368, 368] },
      { name: 'Miscellaneous', range: [369, 395] },
    ];

    return categories.map(category => ({
      ...category,
      count: articles.filter(article => 
        article.article >= category.range[0] && article.article <= category.range[1]
      ).length
    }));
  };

  return {
    articles,
    loading,
    searchArticles,
    getArticleByNumber,
    getArticleCategories,
    totalArticles: articles.length
  };
};