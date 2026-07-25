import { useEffect } from "react";
import '../index.css'
import '../styles/animations.css'
import Preloader from '../components/Preloader'
import { NavigateProvider } from '../components/NavigateProvider'

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    document.body.style.removeProperty("overflow");
    document.documentElement.style.removeProperty("overflow");
  }, []);

  return (
    <>
      <Preloader />
      <NavigateProvider>
        <Component {...pageProps} />
      </NavigateProvider>
    </>
  )
}

export default MyApp
