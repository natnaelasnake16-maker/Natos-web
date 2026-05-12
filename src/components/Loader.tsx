import { useEffect, useState } from 'react';

export default function Loader() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHidden(true);
      window.dispatchEvent(new Event('loaderFinished'));
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader ${isHidden ? 'hidden' : ''}`} id="loader">
      <div className="loader-flame-wrap">
        <div className="loader-flame-outer"></div>
        <div className="loader-flame-mid"></div>
        <div className="loader-flame-core"></div>
      </div>
      <div className="loader-text">ናቶስ</div>
    </div>
  );
}
