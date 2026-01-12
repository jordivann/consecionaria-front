import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./MainLayout.css";

type Props = {
  children: React.ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
