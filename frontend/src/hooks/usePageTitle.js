import { useEffect } from "react";

function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | FranksFashion`;
  }, [title]);
}

export default usePageTitle;