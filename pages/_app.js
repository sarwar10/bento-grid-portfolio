import "@/styles/globals.css";
import { Bricolage_Grotesque } from "next/font/google";


// Font setup
const bricolage = Bricolage_Grotesque({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bricolage",
});



export default function App({ Component, pageProps }) {
  return (
    <main className={`${bricolage.variable}`}>
      
      <Component {...pageProps} />
      
    </main>
  );
}
