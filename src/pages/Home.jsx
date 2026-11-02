import BannerCatalog from "../components/layout/navigation/BannerCatalog.jsx";
import CategoryList from "../components/layout/navigation/CategoryList.jsx";
import PromotionsList from "../components/layout/navigation/PromotionsList.jsx";
import AboutCompanyBanner from "../components/layout/navigation/AboutCompanyBanner.jsx";
import StreetsOfShop from "../components/layout/navigation/StreetsOfShop.jsx";

export default function Home(){
    return (
        <>
            <BannerCatalog className='mb-3'/>
            <CategoryList/>
            <PromotionsList/>
            <AboutCompanyBanner/>
            <StreetsOfShop className='mb-3'/>
        </>
    )
}