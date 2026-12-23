import { useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA } from '../defaultContent';
import { publicApi } from '../config/api';

export function useSiteData() {
  const [data, setData] = useState(DEFAULT_SITE_DATA);

  useEffect(() => {
    publicApi
      .get('/site')
      .then((res) => {
        if (res.data?.content) {
          setData({
            content: res.data.content,
            projects: res.data.projects?.length ? res.data.projects : DEFAULT_SITE_DATA.projects,
            certifications: res.data.certifications?.length
              ? res.data.certifications
              : DEFAULT_SITE_DATA.certifications,
            reviews: res.data.reviews?.length ? res.data.reviews : DEFAULT_SITE_DATA.reviews,
          });
        }
      })
      .catch(() => {
        // Fallback to default content
      });
  }, []);

  return data;
}
