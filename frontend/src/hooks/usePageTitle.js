import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const usePageTitle = (title) => {
  const location = useLocation();

  useEffect(() => {
    const baseTitle = 'EventPulse';
    if (title) {
      document.title = `${title} | ${baseTitle}`;
    } else {
      document.title = `${baseTitle} | Discover Local Events`;
    }
  }, [title, location]);
};

export default usePageTitle;
