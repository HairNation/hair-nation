import Effects from "./Effects";
import FloatingButtons from "./FloatingButtons";
import Footer from "./Footer";
import Header from "./Header";

/** The header, footer and floating buttons that every page has. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Effects />
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
